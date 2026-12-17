const EMAIL_PATTERN =
  /[^\s@"'<>()[\]/\\?&=:;,]+(?:@|%40)[^\s@"'<>()[\]/\\?&=:;,%]+\.[a-z]{2,}/gi
const LOGIN_PARAM_PATTERN = /\b(otp|challengeId)=[^&#\s]+/g

function redactInPlace(value: unknown, seen: WeakSet<object>): void {
  if (typeof value !== 'object' || value === null || seen.has(value)) {
    return
  }
  seen.add(value)

  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry === 'string') {
      Reflect.set(
        value,
        key,
        entry
          .replace(EMAIL_PATTERN, '[email]')
          .replace(LOGIN_PARAM_PATTERN, '$1=[redacted]'),
      )
    } else if (key !== 'sdkProcessingMetadata') {
      redactInPlace(entry, seen)
    }
  }
}

export function redactPersonalData<T extends object>(event: T): T {
  redactInPlace(event, new WeakSet())
  return event
}
