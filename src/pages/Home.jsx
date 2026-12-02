import { Link } from 'react-router-dom'
import DirectionCards from '../components/DirectionCards'
import { HubSearch } from '../components/Search'
import { SECTION_LIST_TEXT, STUDENT_GUIDE, UNIVERSITY, pages, plural, totalMaterials } from '../lib/catalog'
import { useTitle } from '../lib/useTitle'

const home = pages.home

export default function Home() {
  useTitle(null)
  return (
    <>
      {/* IFNMU Education Hub — перший екран */}
      <section className="bg-brand text-white">
        <div className="wrap py-14 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end">
            <div>
              <h1 className="font-display font-semibold uppercase leading-[0.95] tracking-[-0.02em]">
                <span className="block text-[3.2rem] sm:text-7xl lg:text-[5.5rem]">IFNMU</span>
                <span className="block text-[1.65rem] sm:text-4xl lg:text-[2.85rem]">Education Hub</span>
              </h1>
              <p className="mt-5 max-w-xl text-xl text-white sm:text-2xl">
                Навчальні ресурси для майбутніх фахівців охорони здоров’я
              </p>
            </div>
            <p className="max-w-lg text-lg text-white/85 lg:pb-1">
              {totalMaterials} {plural(totalMaterials, 'навчальний блок', 'навчальні блоки', 'навчальних блоків')} з {SECTION_LIST_TEXT}:
              відео маніпуляцій, покрокові алгоритми, матеріали до ЄДКІ. Відкрито для всіх, без реєстрації.
            </p>
          </div>
          <div className="mt-10 text-ink">
            <HubSearch id="home-search" />
          </div>
          <div className="mt-10">
            <DirectionCards tone="dark" />
          </div>
        </div>
      </section>

      {/* Інше */}
      <section className="wrap mt-16 grid gap-4 md:grid-cols-3">
        <Link to="/nmt" className="group rounded-xl border border-line bg-white p-6 hover:border-ink/40">
          <h2 className="font-display text-lg font-semibold">Вступникам: НМТ</h2>
          <p className="mt-2 text-[15px] text-muted">Пробне тестування, взірці завдань і офіційні документи УЦОЯО в одному місці.</p>
        </Link>
        <Link to="/authors" className="group rounded-xl border border-line bg-white p-6 hover:border-ink/40">
          <h2 className="font-display text-lg font-semibold">Автори</h2>
          <p className="mt-2 text-[15px] text-muted">Хто створює навчальні блоки хабу та як розвивалася платформа.</p>
        </Link>
        <a href={STUDENT_GUIDE} target="_blank" rel="noopener" className="group rounded-xl border border-line bg-white p-6 hover:border-ink/40">
          <h2 className="font-display text-lg font-semibold">Student Guide ↗</h2>
          <p className="mt-2 text-[15px] text-muted">Довідник студента ІФНМУ: корпуси, гуртожитки, бібліотека, деканати.</p>
        </a>
      </section>

      <section className="wrap mt-16">
        <a href={UNIVERSITY.site} target="_blank" rel="noopener" className="group grid overflow-hidden rounded-xl bg-ink text-white md:grid-cols-2">
          <img src={home.ifnmuLogo} alt="Головний корпус ІФНМУ" loading="lazy" className="h-64 w-full object-cover md:h-full" />
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <h2 className="font-display text-2xl font-semibold leading-tight lg:text-3xl">{UNIVERSITY.name}</h2>
            <span className="mt-6 inline-flex w-fit rounded-md bg-white px-4 py-2.5 font-medium text-ink group-hover:bg-white/90">Сайт університету ↗</span>
          </div>
        </a>
      </section>
    </>
  )
}
