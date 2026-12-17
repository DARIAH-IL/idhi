const EMAIL_PATTERN =
  /[^\s@"'<>()[\]/\\?&=:;,]+(?:@|%40)[^\s@"'<>()[\]/\\?&=:;,%]+\.[a-z]{2,}/gi

function redactInPlace(value: unknown, seen: WeakSet<object>): void {
  if (typeof value !== 'object' || value === null || seen.has(value)) {
    return
  }
  seen.add(value)

  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry === 'string') {
      Reflect.set(value, key, entry.replace(EMAIL_PATTERN, '[email]'))
    } else if (key !== 'sdkProcessingMetadata') {
      redactInPlace(entry, seen)
    }
  }
}

export function redactEmails<T extends object>(event: T): T {
  redactInPlace(event, new WeakSet())
  return event
}
