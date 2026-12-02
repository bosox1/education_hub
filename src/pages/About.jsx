import Slider from '../components/Slider'
import Rich from '../components/Rich'
import { HISTORY, MILESTONES, TODAY } from '../data/about'
import { pages } from '../lib/catalog'
import { useTitle } from '../lib/useTitle'

const home = pages.home

export default function About() {
  useTitle('Про коледж')
  const [intro, ...rest] = HISTORY

  return (
    <>
      <section className="wrap pt-12 lg:pt-16">
        <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">Про коледж</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{intro.lead}</p>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map(([year, text]) => (
            <li key={year} className="bg-white p-5">
              <p className="font-display text-2xl font-semibold text-brand">{year}</p>
              <p className="mt-2 text-[15px] leading-snug text-muted">{text}</p>
            </li>
          ))}
          <li className="bg-brand p-5 text-white">
            <p className="font-display text-2xl font-semibold">Сьогодні</p>
            <p className="mt-2 text-[15px] leading-snug text-white/90">{TODAY}</p>
          </li>
        </ol>
      </section>

      <article className="wrap mt-16 max-w-page">
        <div className="max-w-read">
          <h2 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{intro.title}</h2>
          <div className="mt-6 space-y-4 text-[17px] leading-[1.75]">
            {intro.paras.map((p, i) => <p key={i}><Rich text={p} /></p>)}
          </div>

          {rest.map((b) => (
            <section key={b.title} className="mt-14">
              <h2 className="font-display text-2xl font-semibold leading-tight">{b.title}</h2>
              <div className="mt-5 space-y-4 text-[17px] leading-[1.75]">
                {b.paras.map((p, i) => <p key={i}><Rich text={p} /></p>)}
                {b.list && (
                  <ul className="space-y-2 pl-1">
                    {b.list.map((li) => (
                      <li key={li} className="flex gap-3">
                        <span className="mt-[0.7em] h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                        <span><Rich text={li} /></span>
                      </li>
                    ))}
                  </ul>
                )}
                {b.after?.map((p, i) => <p key={`a${i}`}><Rich text={p} /></p>)}
              </div>
            </section>
          ))}
        </div>
      </article>

      {/* Фото — в самому низу сторінки */}
      <section className="wrap mt-20 grid items-center gap-10 border-t border-line pt-14 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <img src={home.logo} alt="Логотип фахового медичного коледжу ІФНМУ" className="h-24 w-24 rounded-full bg-white object-contain p-1 ring-1 ring-line" />
          <h2 className="mt-6 font-display text-3xl font-semibold leading-[1.1] sm:text-4xl">Фаховий медичний коледж ІФНМУ</h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Готуємо медичних сестер, зубних техніків і асистентів фармацевта. Перших студентів набрали у 1997 році,
            а клінічні дисципліни викладають на кафедрах медичного університету.
          </p>
        </div>
        <Slider images={home.slides} alts={['Колектив коледжу', 'Студентка в навчальній лабораторії', 'Практичне заняття з медсестринства', 'Випускники коледжу']} className="aspect-[4/3]" />
      </section>
    </>
  )
}
