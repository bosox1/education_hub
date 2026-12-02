import { SECTION_META } from '../lib/catalog'

/** Кольорова позначка розділу (замість кодів спеціальностей) */
export function SectionDot({ section, className = '' }) {
  return <span aria-hidden="true" className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${className}`} style={{ background: SECTION_META[section].hex }} />
}

const PATHS = {
  medicine: (
    <>
      <rect x="22" y="8" width="20" height="48" rx="3" />
      <rect x="8" y="22" width="48" height="20" rx="3" />
    </>
  ),
  pediatrics: (
    <>
      <circle cx="32" cy="16" r="8" />
      <path d="M20 58V40l-6-8M44 58V40l6-8M20 40c0-6 5-12 12-12s12 6 12 12" />
    </>
  ),
  cosmetology: (
    <>
      <path d="M32 6c10 14 16 24 16 32a16 16 0 0 1-32 0c0-8 6-18 16-32z" />
      <path d="M25 40a7 7 0 0 0 7 7" />
    </>
  ),
  rehabilitation: (
    <>
      <circle cx="36" cy="10" r="5" />
      <path d="M33 18l-7 16 10 6v16M26 34l-8 8M36 24l10 8 6-2M30 50l-8 8" />
    </>
  ),
}

/** Обкладинка для розділу без фото */
export function SectionCover({ section }) {
  const meta = SECTION_META[section]
  return (
    <div className="flex h-full w-full items-center justify-center" style={{ background: meta.softHex, color: meta.hex }}>
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {PATHS[section]}
      </svg>
    </div>
  )
}
