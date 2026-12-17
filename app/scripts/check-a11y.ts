import { AxeBuilder } from '@axe-core/playwright'
import { chromium } from 'playwright'
import type { Browser, Page, Route } from 'playwright'
import { preview } from 'vite'

interface Scenario {
  path: string
  signedIn?: boolean
  viewport?: { width: number; height: number }
}

const LANGUAGES = ['en', 'he', 'ar']
const AXE_TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice',
]
const DESKTOP = { width: 1280, height: 800 }
const ZOOMED_200 = { width: 640, height: 400 }
const ZOOMED_400 = { width: 320, height: 256 }

const audit = {
  createdAt: '2026-01-10T09:00:00.000Z',
  createdBy: 'editor@example.org',
  modifiedAt: '2026-02-10T09:00:00.000Z',
  modifiedBy: 'editor@example.org',
}

const person = {
  id: 'idhi:person:test01',
  type: 'idhi:Person',
  given_name: [{ language: 'en', value: 'Sample' }],
  family_name: [{ language: 'en', value: 'Person' }],
  description: [{ language: 'en', value: 'A made-up person.' }],
  orcid: 'https://orcid.org/0000-0000-0000-0000',
  tags: ['sample'],
  audit,
}

const project = {
  id: 'idhi:project:test01',
  type: 'idhi:Project',
  name: [
    { language: 'en', value: 'Sample project' },
    { language: 'he', value: 'מיזם לדוגמה' },
  ],
  description: [
    { language: 'en', value: 'A made-up project.' },
    { language: 'he', value: 'מיזם שאינו קיים.' },
  ],
  start_date: '2024-01-01',
  digital_humanities_activities: ['tadirah:analyzing'],
  homepage: 'https://example.org/project',
  contact_email: 'contact@example.org',
  same_as: ['https://example.org/same'],
  tags: ['sample', 'archive'],
  uses_tools: ['idhi:tool:missing1'],
  project_participations: [
    { participant: person.id, start_date: '2024-01-01' },
  ],
  audit,
}

const entities = [project, person]
const admin = {
  id: 'admin@example.org',
  email: 'admin@example.org',
  isAdmin: true,
  groups: ['editors'],
}

const projectPath = `/entities/${encodeURIComponent(encodeURIComponent(project.id))}`

const scenarios: Scenario[] = [
  { path: '/' },
  { path: '/entities' },
  { path: projectPath },
  { path: '/about' },
  { path: '/about/ai' },
  { path: '/privacy-policy' },
  { path: '/terms-of-use' },
  { path: '/accessibility' },
  { path: '/no-such-page' },
  { path: projectPath, signedIn: true },
  { path: `${projectPath}/edit`, signedIn: true },
  { path: '/entities/new', signedIn: true },
  { path: '/entities/new?type=idhi:Person', signedIn: true },
  { path: '/admin', signedIn: true },
  { path: '/', viewport: ZOOMED_400 },
  { path: '/entities', viewport: ZOOMED_200 },
  { path: '/entities', viewport: ZOOMED_400 },
  { path: projectPath, viewport: ZOOMED_400 },
]

function apiResponse(path: string): unknown {
  if (path === '/api/v1/entities') {
    return {
      results: entities,
      total: entities.length,
      facets: {
        type: [
          { value: 'idhi:Project', count: 1 },
          { value: 'idhi:Person', count: 1 },
        ],
        tags: [
          { value: 'sample', count: 2 },
          { value: 'archive', count: 1 },
        ],
      },
    }
  }
  if (path === '/api/v1/session') {
    return admin
  }
  if (path === '/api/v1/users') {
    return { results: [admin], total: 1 }
  }
  if (path === '/api/v1/users/groups') {
    return admin.groups
  }
  if (path === '/api/v1/users/invites') {
    return [
      {
        id: 'idhi:invite:AAAAAAAA',
        email: 'invited@example.org',
        expiration: '2099-01-01T00:00:00.000Z',
        audit,
      },
    ]
  }
  return entities.find(
    (entity) => decodeURIComponent(path) === `/api/v1/entities/${entity.id}`,
  )
}

async function answerRequest(route: Route, origin: string): Promise<void> {
  const url = new URL(route.request().url())
  if (url.origin === origin || url.protocol === 'data:') {
    return route.continue()
  }
  if (!url.pathname.startsWith('/api/v1/')) {
    return route.abort()
  }

  const headers = {
    'access-control-allow-origin': '*',
    'access-control-allow-headers': '*',
    'access-control-allow-methods': '*',
  }
  if (route.request().method() === 'OPTIONS') {
    return route.fulfill({ status: 204, headers })
  }

  const json = apiResponse(url.pathname)
  return json === undefined
    ? route.fulfill({
        status: 404,
        headers,
        json: { errorCode: 'EntityNotFound', message: 'Not found' },
      })
    : route.fulfill({ headers, json })
}

function signInScript(): { key: string; value: string } {
  const payload = Buffer.from(JSON.stringify(admin)).toString('base64url')
  return {
    key: 'idhi-auth',
    value: JSON.stringify({
      state: { token: `test.${payload}.test`, user: admin },
      version: 0,
    }),
  }
}

async function findProblems(page: Page, scenario: Scenario): Promise<string[]> {
  const { violations } = await new AxeBuilder({ page })
    .withTags(AXE_TAGS)
    .analyze()
  const problems = violations.flatMap((violation) =>
    violation.nodes.map(
      (node) =>
        `${violation.id}: ${violation.help}\n      ${node.target.join(' ')}\n      ${node.html.slice(0, 200)}`,
    ),
  )

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  )
  if (overflow > 0) {
    problems.push(`The page scrolls sideways by ${overflow}px`)
  }

  const pathname = new URL(page.url()).pathname
  const expected = new URL(scenario.path, page.url()).pathname
  if (pathname !== expected) {
    problems.push(`Expected ${expected} but the app opened ${pathname}`)
  }

  return problems
}

async function checkScenario(
  browser: Browser,
  origin: string,
  scenario: Scenario,
  language: string,
): Promise<string[]> {
  const context = await browser.newContext({
    viewport: scenario.viewport ?? DESKTOP,
    reducedMotion: 'reduce',
    locale: language,
  })
  try {
    await context.route('**/*', (route) => answerRequest(route, origin))
    if (scenario.signedIn) {
      await context.addInitScript(({ key, value }) => {
        window.localStorage.setItem(key, value)
      }, signInScript())
    }

    const page = await context.newPage()
    const url = new URL(scenario.path, origin)
    url.searchParams.set('lang', language)
    await page.goto(url.href)
    await page.waitForLoadState('networkidle')
    await page.locator('h1').first().waitFor()
    return await findProblems(page, scenario)
  } finally {
    await context.close()
  }
}

const server = await preview({
  logLevel: 'error',
  preview: { host: '127.0.0.1', port: 4179 },
})
const origin = 'http://127.0.0.1:4179'
const browser = await chromium.launch()
let problemCount = 0

try {
  for (const language of LANGUAGES) {
    const results = await Promise.all(
      scenarios.map(async (scenario) => ({
        scenario,
        problems: await checkScenario(browser, origin, scenario, language),
      })),
    )
    for (const { scenario, problems } of results) {
      const { width, height } = scenario.viewport ?? DESKTOP
      const name = `${language} ${scenario.path} ${width}x${height}${scenario.signedIn ? ' signed in' : ''}`
      problemCount += problems.length
      console.log(`${problems.length === 0 ? 'ok  ' : 'FAIL'} ${name}`)
      for (const problem of problems) {
        console.log(`    ${problem}`)
      }
    }
  }
} finally {
  await browser.close()
  await server.close()
}

if (problemCount > 0) {
  console.error(`Found ${problemCount} accessibility problems`)
  process.exitCode = 1
}
