import catalog from '../data/catalog.json'
import pages from '../data/pages.json'

export { pages }
export const sections = catalog.sections
export const materials = catalog.materials

export const SECTION_ORDER = ['nursing', 'dentistry', 'pharmacy', 'medicine', 'pediatrics', 'cosmetology', 'rehabilitation']

// Тексти й кольори розділів. lead: null — розділ ще наповнюється.
export const SECTION_META = {
  nursing: {
    short: 'Медсестринство',
    lead: 'Маніпуляції з відео та покроковими алгоритмами, підготовка до ЄДКІ, тактична медицина й навчальні модулі колег з Канади.',
    hex: '#0E7C7B', softHex: '#E1F0EF', icon: 'nursing',
  },
  dentistry: {
    short: 'Стоматологія',
    lead: 'Клініко-лабораторні етапи ортопедичних конструкцій, відбитки, артикулятори, цифрові протоколи та подкасти.',
    hex: '#2F5DA8', softHex: '#E4EBF6', icon: 'dentistry',
  },
  pharmacy: {
    short: 'Фармація',
    lead: 'Експрес-методи ідентифікації, лабораторні досліди з органічної хімії, фармацевтична опіка та культура сервісу в аптеці.',
    hex: '#B26F12', softHex: '#F6ECDD', icon: 'pharmacy',
  },
  medicine: {
    short: 'Медицина',
    lead: null,
    hex: '#5B4BA0', softHex: '#ECE9F6', icon: 'medicine',
  },
  pediatrics: {
    short: 'Педіатрія',
    lead: null,
    hex: '#2F7D3B', softHex: '#E3F1E5', icon: 'pediatrics',
  },
  cosmetology: {
    short: 'Косметологія',
    lead: null,
    hex: '#A8437A', softHex: '#F6E6EF', icon: 'cosmetology',
  },
  rehabilitation: {
    short: 'Терапія та реабілітація',
    lead: null,
    hex: '#4A6E86', softHex: '#E4ECF1', icon: 'rehabilitation',
  },
}

export const UNIVERSITY = {
  name: 'Івано-Франківський національний медичний університет',
  site: 'https://ifnmu.edu.ua/',
  phone: '(0342) 53-32-95',
  phoneHref: 'tel:+380342533295',
  address: 'вул. Галицька, 2, м. Івано-Франківськ',
  map: 'https://maps.google.com/?q=%D0%86%D0%A4%D0%9D%D0%9C%D0%A3+%D0%93%D0%B0%D0%BB%D0%B8%D1%86%D1%8C%D0%BA%D0%B0+2+%D0%86%D0%B2%D0%B0%D0%BD%D0%BE-%D0%A4%D1%80%D0%B0%D0%BD%D0%BA%D1%96%D0%B2%D1%81%D1%8C%D0%BA',
  // Соцмережі університету (як на linktr.ee/ifnmu); порядок = порядок у футері
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/ifnmu.edu.ua/' },
    { name: 'Instagram', href: 'https://www.instagram.com/ifnmu_official' },
    { name: 'YouTube', href: 'https://www.youtube.com/channel/UCkK6tqrB0tUivA05HCPT5oA' },
    { name: 'X', href: 'https://x.com/ifnmu_official' },
  ],
}

export const STUDENT_GUIDE = 'https://studentguide.ifnmu.edu.ua/'

/* ---------- Пошук ---------- */
export function normalize(s) {
  return (s || '')
    .toLowerCase()
    .replace(/[’'ʼ`"«»“”]/g, '')
    .replace(/ё/g, 'е')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Теги блоку — те, що реально є в матеріалі */
export function itemTags(item) {
  const m = item.material ? materials[item.material] : null
  const tags = []
  if (item.flavor === 'podcasts') tags.push('Аудіо')
  if (m?.videos) tags.push(m.videos > 1 ? `${m.videos} відео` : 'Відео')
  if (m?.algorithm) tags.push('Алгоритм')
  if (m?.pdf) tags.push('PDF')
  else if (m?.files) tags.push('Файли')
  if (m?.lang === 'en' || item.flavor === 'canada') tags.push('English')
  if (item.external || item.flavor === 'tccc' || m?.link) tags.push('Зовнішній ресурс')
  return tags
}

/** Перелік назв розділів у родовому відмінку для текстів */
export const SECTION_LIST_TEXT = 'медсестринства, стоматології, фармації, медицини, педіатрії, косметології, терапії та реабілітації'

export const FILTERS = [
  { key: 'all', label: 'Усе' },
  { key: 'video', label: 'З відео', test: (it) => materials[it.material]?.videos > 0 },
  { key: 'algo', label: 'Алгоритм дій', test: (it) => materials[it.material]?.algorithm },
  { key: 'en', label: 'Англійською', test: (it) => it.flavor === 'canada' || materials[it.material]?.lang === 'en' },
]

export function itemHref(item) {
  return item.href
}

export function itemImage(item) {
  const m = item.material ? materials[item.material] : null
  return item.image || m?.thumb || null
}

/** Плаский індекс усіх блоків хабу для глобального пошуку */
export const searchIndex = (() => {
  const seen = new Map()
  for (const key of SECTION_ORDER) {
    for (const it of sections[key].items) {
      const id = it.href
      if (seen.has(id)) {
        seen.get(id).sections.push(key)
        continue
      }
      const m = it.material ? materials[it.material] : null
      seen.set(id, {
        ...it,
        sections: [key],
        hay: normalize([it.title, it.subtitle, m?.title, m?.desc].join(' ')),
      })
    }
  }
  return [...seen.values()]
})()

export function search(query, list = searchIndex) {
  const words = normalize(query).split(' ').filter(Boolean)
  if (!words.length) return list
  return list.filter((it) => words.every((w) => (it.hay ?? normalize(it.title + ' ' + it.subtitle)).includes(w)))
}

export const totalMaterials = searchIndex.length

export function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100
  if (m10 === 1 && m100 !== 11) return one
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few
  return many
}
