import { Link } from 'react-router-dom'
import Rich from '../components/Rich'
import { pages } from '../lib/catalog'
import { useTitle } from '../lib/useTitle'

const INTRO = [
  '**IFNMU EDUCATION HUB** – цифровий освітній простір Івано-Франківського національного медичного університету, створений для об’єднання навчальних матеріалів, обміну знаннями та досвідом і розширення можливостей самостійного навчання студентів.',
  'Першу версію платформи розробили **Олександр Бульбук молодший та доцент Олександр Бульбук**, тодішній директор фахового медичного коледжу ІФНМУ. Восени 2022 року Освітній хаб було презентовано як цифровий ресурс, покликаний зробити навчальні матеріали доступнішими та розширити можливості освітнього процесу.',
]
const OSCAR = 'У 2023 році платформа здобула **перше місце на Всеукраїнському конкурсі «Педагогічний Оскар-2023»** у номінації «Інноваційні моделі відкритої освіти. Цифровізація освітнього процесу у закладі фахової передвищої освіти». Це стало визнанням інноваційного підходу до створення та використання цифрових освітніх ресурсів.'
const OUTRO = [
  'У 2026 році IFNMU EDUCATION HUB отримав нове бачення та технічне оновлення, розширивши перспективи розвитку на рівні університету. Роботу над модернізацією платформи здійснили доцент **Богдан Геник**, начальник відділу інформаційно-технічного забезпечення ІФНМУ, та **Олександр Бульбук**, проректор з науково-педагогічної роботи, стратегічного розвитку та інновацій ІФНМУ.',
  'Навчальні матеріали Освітнього хабу створюють науково-педагогічні та педагогічні працівники Івано-Франківського національного медичного університету та фахового медичного коледжу. До розробки окремих навчальних блоків також долучалися викладачі й фахівці інших українських закладів медичної освіти, а також колеги з Канади та Польщі.',
  '**IFNMU EDUCATION HUB – це результат спільної роботи, професійного досвіду, творчих ідей та відкритості до співпраці.** Авторство та інформація про розробників кожного навчального блоку зазначені безпосередньо в його матеріалах.',
]

export default function Authors() {
  useTitle('Автори освітнього хабу')
  const items = pages.authors
  return (
    <>
      <section className="wrap pt-12 lg:pt-16">
        <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">Автори освітнього хабу</h1>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div className="max-w-read space-y-4 text-[17px] leading-[1.75]">
            {INTRO.map((p) => <p key={p}><Rich text={p} /></p>)}
            <p><Rich text={OSCAR} /></p>
            {OUTRO.map((p) => <p key={p}><Rich text={p} /></p>)}
          </div>
          <figure className="lg:sticky lg:top-24 lg:self-start">
            <img src="/media/img/pedagogical-oscar-2023.jpg" alt="Диплом за перше місце у Всеукраїнському конкурсі «Педагогічний Оскар-2023»" loading="lazy" className="w-full max-w-md rounded-xl border border-line" />
            <figcaption className="mt-2 text-sm text-muted">Перше місце, «Педагогічний Оскар-2023»</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap mt-16">
        <h2 className="font-display text-2xl font-semibold">Навчальні видання й колективи авторів</h2>
        <div className="mt-6 space-y-6">
          {items.map((a, i) => (
            <article key={i} className="grid overflow-hidden rounded-xl border border-line bg-white md:grid-cols-[18rem_1fr]">
              {a.image && <img src={a.image} alt="" loading="lazy" className="h-56 w-full object-cover md:h-full" />}
              <div className="p-6 sm:p-8">
                <h3 className="text-lg font-semibold leading-snug sm:text-xl">{a.title}</h3>
                {a.text && <p className="mt-3 text-[15px] leading-relaxed text-muted">{a.text}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap mt-12">
        <Link to="/hub" className="btn">До освітнього хабу</Link>
      </section>
    </>
  )
}
