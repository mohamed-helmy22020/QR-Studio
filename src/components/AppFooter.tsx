import { Icon } from './Icon'

/** Privacy promise shown on every screen. */
export function AppFooter() {
  return (
    <footer className="mt-6 border-t border-line bg-surface/60">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted sm:flex-row sm:px-6">
        <p className="flex items-center gap-1.5 text-center sm:text-left">
          <Icon name="check" className="h-3.5 w-3.5 text-success" />
          100% client-side. No network calls, no analytics, no accounts, no
          tracking.
        </p>
        <p className="font-mono text-[11px]">
          Settings stay in your browser's localStorage.
        </p>
      </div>
    </footer>
  )
}
