import { useEffect } from 'react'

const BASE = 'IFNMU Education Hub'

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${BASE}` : `${BASE} — навчальні ресурси ІФНМУ`
  }, [title])
}
