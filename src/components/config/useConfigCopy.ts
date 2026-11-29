import { useState } from 'react'

type SetBusy = (value: boolean) => void

/** Runs a clipboard action with a busy flag and user-facing error handling. */
export function useConfigCopy(
  onCopyConfig: () => Promise<void>,
  onCopyShareLink: () => Promise<void>,
  onError: (message: string | null) => void,
) {
  const [copying, setCopying] = useState(false)
  const [sharing, setSharing] = useState(false)

  const run = async (
    setBusy: SetBusy,
    action: () => Promise<void>,
    fallback: string,
  ) => {
    setBusy(true)
    onError(null)
    try {
      await action()
    } catch (err) {
      onError(err instanceof Error ? err.message : fallback)
    } finally {
      setBusy(false)
    }
  }

  return {
    copying,
    sharing,
    copyConfig: () => run(setCopying, onCopyConfig, 'Could not copy config.'),
    copyShareLink: () =>
      run(setSharing, onCopyShareLink, 'Could not create a share link.'),
  }
}
