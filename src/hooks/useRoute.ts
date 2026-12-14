import { useSyncExternalStore } from 'react'

const fallback = '/professional/overview'
const aliases: Record<string, string> = { '#work': '/professional/projects', '#person': '/professional/about', '#contact': '/professional/contact', '#off-duty': '/creative/storybook', '#top': fallback, '#main': fallback }
function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}
function snapshot() {
  const hash = window.location.hash
  return hash.startsWith('#/') ? hash.slice(1).replace(/\/$/, '') : aliases[hash] ?? fallback
}
export function useRoute() { return useSyncExternalStore(subscribe, snapshot, () => fallback) }
export function navigate(path: string) { window.location.hash = path }
