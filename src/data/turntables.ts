import type { ThemeId } from './worlds'

const base = import.meta.env.BASE_URL
export const turntableSheets = (theme: ThemeId) => [
  `${base}images/turntables/${theme}-a.webp`,
  `${base}images/turntables/${theme}-b.webp`,
] as const

export const angleNames = ['original three-quarter view', 'front', 'inner front three-quarter view', 'inner side', 'inner heel three-quarter view', 'heel', 'outer heel three-quarter view', 'outer side'] as const
