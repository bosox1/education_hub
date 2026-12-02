import { Link } from 'react-router-dom'
import { SECTION_META, SECTION_ORDER, pages, plural, sections } from '../lib/catalog'
import { SectionCover } from './SectionMark'

function countLabel(count) {
  return count
    ? `${count} ${plural(count, 'навчальний блок', 'навчальні блоки', 'навчальних блоків')}`
    : 'Матеріали готуються'
}

/** Напрями хабу: наповнені розділи великими картками з фото, нові — компактним рядком */
export default function DirectionCards({ tone = 'light' }) {
  const banners = pages.home.banners
  const card = tone === 'dark' ? 'bg-white text-ink' : 'border border-line bg-white'
  const main = SECTION_ORDER.filter((k) => banners[k])
  const extra = SECTION_ORDER.filter((k) => !banners[k])

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        {main.map((k) => {
          const meta = SECTION_META[k]
          return (
            <Link key={k} to={`/hub/${k}`} className={`group relative flex flex-col overflow-hidden rounded-xl ${card}`}>
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={banners[k]} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                <span className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: meta.hex }} />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-semibold">{meta.short}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-snug text-muted">{meta.lead}</p>
                <p className="mt-4 font-medium" style={{ color: meta.hex }}>{countLabel(sections[k].items.length)}</p>
              </div>
            </Link>
          )
        })}
      </div>

      {extra.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {extra.map((k) => {
            const meta = SECTION_META[k]
            return (
              <Link key={k} to={`/hub/${k}`} className={`group flex items-center gap-4 overflow-hidden rounded-xl p-3 pr-4 ${card}`}>
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg [&_svg]:h-9 [&_svg]:w-9">
                  <SectionCover section={k} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-[15px] font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">{meta.short}</h3>
                  <p className="mt-1 text-sm font-medium" style={{ color: meta.hex }}>{countLabel(sections[k].items.length)}</p>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
