import { Link } from 'react-router-dom'
import DirectionCards from '../components/DirectionCards'
import { HubSearch } from '../components/Search'
import { useTitle } from '../lib/useTitle'

const AUDIENCE = [
  'Студенти Івано-Франківського національного медичного університету',
  'Студенти фахового медичного коледжу ІФНМУ',
  'Студенти інших закладів медичної та фармацевтичної освіти',
  'Усі, хто прагне поглибити знання, вдосконалити практичні навички та використовувати сучасні освітні ресурси у сфері охорони здоров’я',
]

const ABOUT = [
  'IFNMU Education Hub – відкритий освітній ресурс Івано-Франківського національного медичного університету, створений для підтримки навчання, самостійної підготовки та розвитку професійних компетентностей у галузі охорони здоров’я.',
  'Платформа об’єднує навчальні матеріали, відео, практичні алгоритми, тестові завдання, клінічні випадки та інші освітні ресурси, що допомагають студентам поглиблювати знання, вдосконалювати практичні навички й ефективніше готуватися до освітніх та професійних викликів.',
  'Освітній хаб розвивається як простір відкритого доступу до знань, у якому навчальні матеріали систематизовані за освітніми напрямами та доступні для використання незалежно від місця перебування і часу.',
  'Мета IFNMU Education Hub — розширювати можливості навчання, підтримувати самостійну освітню діяльність студентів та сприяти розвитку сучасної медичної освіти.',
]

export default function Hub() {
  useTitle('Про освітній хаб')
  return (
    <>
      <section className="wrap pt-12 lg:pt-16">
        <h1 className="font-display font-semibold uppercase leading-[0.95] tracking-[-0.02em] text-brand">
          <span className="block text-5xl sm:text-6xl lg:text-7xl">IFNMU</span>
          <span className="block text-[1.65rem] sm:text-4xl lg:text-[2.6rem]">Education Hub</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          Навчальні матеріали IFNMU Education Hub – відео, алгоритми практичних навичок, тестові завдання, матеріали для підготовки до ЄДКІ,
          посібники та ресурси з віртуальної симуляції для студентів різних освітніх напрямів.
        </p>
        <div className="mt-8 max-w-3xl">
          <HubSearch />
        </div>
      </section>

      <section className="wrap mt-14">
        <DirectionCards />
      </section>

      <section className="wrap mt-20 grid gap-12 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <h2 className="font-display text-2xl font-semibold">Для кого цей хаб</h2>
          <ul className="mt-5 space-y-3">
            {AUDIENCE.map((a) => (
              <li key={a} className="flex gap-3 text-[17px]">
                <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
          <Link to="/authors" className="btn-ghost mt-8">Хто створив матеріали</Link>
        </div>

        <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold uppercase tracking-[-0.01em] text-brand">IFNMU Education Hub</h2>
          <div className="mt-4 space-y-4 text-[17px] leading-relaxed">
            {ABOUT.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>
    </>
  )
}
