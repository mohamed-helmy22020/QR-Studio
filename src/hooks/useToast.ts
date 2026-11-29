import { useCallback, useRef, useState } from 'react'
import type { ToastMessage } from '../components/Toast'

export type ShowToast = (
  text: string,
  tone?: ToastMessage['tone'],
) => void

/** Transient feedback with a monotonic id so repeated messages re-animate. */
export function useToast() {
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const toastId = useRef(0)

  const showToast = useCallback<ShowToast>((text, tone = 'success') => {
    toastId.current += 1
    setToast({ id: toastId.current, text, tone })
  }, [])

  const dismissToast = useCallback(() => setToast(null), [])
  return { toast, showToast, dismissToast }
}
