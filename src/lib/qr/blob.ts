import QRCodeStyling from 'qr-code-styling'
import type { FileExtension } from 'qr-code-styling'
import type { QRConfig } from '../../types'
import { buildQROptions } from './options'

/** Loads a generated blob into an image element and releases its object URL. */
export function loadImage(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not read the generated QR image.'))
    }
    img.src = url
  })
}

/** Renders the QR artwork alone, at the size requested by the frame layout. */
export async function getQrBlob(
  config: QRConfig,
  data: string,
  qrSize: number,
  extension: FileExtension,
): Promise<Blob> {
  const qr = new QRCodeStyling(
    buildQROptions(config, data, qrSize, extension === 'svg' ? 'svg' : 'canvas'),
  )
  const raw = await qr.getRawData(extension)
  if (!raw) throw new Error('QR image could not be generated.')
  if (raw instanceof Blob) return raw
  return new Blob([raw as unknown as BlobPart], {
    type: extension === 'svg' ? 'image/svg+xml' : 'image/png',
  })
}
