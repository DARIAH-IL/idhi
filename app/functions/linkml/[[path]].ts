const DOCS_URL = 'https://dariah-il.github.io/idhi-manifests/'
const GENERATED_URL =
  'https://raw.githubusercontent.com/DARIAH-IL/idhi-manifests/refs/tags/v1.5.0/gen/'

const GENERATED_FILES = [
  { mediaType: 'text/turtle', file: 'idhi.owl.ttl' },
  { mediaType: 'application/schema+json', file: 'idhi.schema.json' },
]

function docsPathOf(term: string): string {
  if (term === '' || term === 'idhi') {
    return ''
  }
  if (term.endsWith('Enum')) {
    return `enums/${term}/`
  }
  if (/^[A-Z]/.test(term)) {
    return `classes/${term}/`
  }
  const slot = term.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`)
  return `slots/${slot}/`
}

export async function onRequestGet({
  request,
}: {
  request: Request
}): Promise<Response> {
  const match = /^\/linkml(?:\/(?:(?:class|enum|slot)\/)?(\w*))?\/?$/.exec(
    new URL(request.url).pathname,
  )
  if (!match) {
    return new Response('Not found', { status: 404 })
  }

  const accept = request.headers.get('Accept') ?? ''
  const generated = GENERATED_FILES.find(({ mediaType }) =>
    accept.includes(mediaType),
  )
  if (generated) {
    const upstream = await fetch(GENERATED_URL + generated.file)
    if (!upstream.ok) {
      return new Response('Upstream schema unavailable', { status: 502 })
    }
    return new Response(upstream.body, {
      headers: {
        'Content-Type': `${generated.mediaType}; charset=utf-8`,
        'Access-Control-Allow-Origin': '*',
        Vary: 'Accept',
      },
    })
  }

  return new Response(null, {
    status: 303,
    headers: {
      Location: DOCS_URL + docsPathOf(match[1] ?? ''),
      Vary: 'Accept',
    },
  })
}

export const onRequestHead = onRequestGet
