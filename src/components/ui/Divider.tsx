export function Divider({ className = '' }: { className?: string }) {
  return <hr className={`divider ${className}`} aria-hidden="true" />
}

export function AccentDivider({ className = '' }: { className?: string }) {
  return <hr className={`divider divider-accent ${className}`} aria-hidden="true" />
}
