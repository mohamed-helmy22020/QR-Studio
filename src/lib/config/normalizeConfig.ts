import { clampContent } from '../content'
import { DEFAULT_CONFIG } from '../defaults'
import { normalizeTemplate } from '../templates/normalize'
import type { QRConfig } from '../../types'
import {
  CORNER_DOT_STYLES,
  CORNER_SQUARE_STYLES,
  DOT_STYLES,
  EC_LEVELS,
} from './allowed'
import { hexColor, isRecord, numberInRange, oneOf } from './guards'
import { normalizeFrame } from './normalizeFrame'
import { pickLogo } from './pickLogo'

/**
 * Validates imported/saved JSON and fills in any missing or malformed fields.
 * Keeping this strict means a bad config file can never break the renderer.
 */
export function normalizeConfig(raw: unknown): QRConfig {
  const fallback = DEFAULT_CONFIG
  if (!isRecord(raw)) return fallback

  const rawLogo = isRecord(raw.logo) ? raw.logo : {}

  return {
    content:
      typeof raw.content === 'string' ? clampContent(raw.content) : fallback.content,
    template: normalizeTemplate(raw.template, fallback.template),
    fgColor: hexColor(raw.fgColor, fallback.fgColor),
    bgColor: hexColor(raw.bgColor, fallback.bgColor),
    transparentBg:
      typeof raw.transparentBg === 'boolean'
        ? raw.transparentBg
        : fallback.transparentBg,
    gradientEnabled:
      typeof raw.gradientEnabled === 'boolean'
        ? raw.gradientEnabled
        : fallback.gradientEnabled,
    gradientFrom: hexColor(raw.gradientFrom, fallback.gradientFrom),
    gradientTo: hexColor(raw.gradientTo, fallback.gradientTo),
    gradientAngle: numberInRange(raw.gradientAngle, fallback.gradientAngle, 0, 360),
    dotStyle: oneOf(raw.dotStyle, DOT_STYLES, fallback.dotStyle),
    cornerSquareStyle: oneOf(
      raw.cornerSquareStyle,
      CORNER_SQUARE_STYLES,
      fallback.cornerSquareStyle,
    ),
    cornerDotStyle: oneOf(
      raw.cornerDotStyle,
      CORNER_DOT_STYLES,
      fallback.cornerDotStyle,
    ),
    logo: pickLogo(rawLogo, fallback.logo),
    frame: normalizeFrame(raw.frame, fallback.frame),
    size: numberInRange(raw.size, fallback.size, 128, 2048),
    ecLevel: oneOf(raw.ecLevel, EC_LEVELS, fallback.ecLevel),
    margin: numberInRange(raw.margin, fallback.margin, 0, 80),
    filename:
      typeof raw.filename === 'string' && raw.filename.trim()
        ? raw.filename.slice(0, 80)
        : fallback.filename,
  }
}
