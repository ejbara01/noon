import { useEffect, useRef } from 'react'
import SectionTitle from './SectionTitle'
import suitsImage from '../imports/___.PNG'
import pajamasImage from '../imports/_______.PNG'
import abayaImage from '../imports/______.PNG'
import fasternImage from '../../فاستين.PNG'
import { getAssetUrl } from '../lib/api'

type Category = {
  id: number
  name: string
  description: string
  image_url?: string
}

type SectionsProps = {
  categories: Category[]
  selectedSection: string
  onSelectSection: (section: string) => void
}

const defaultSectionCards = [
  { name: 'العبايات', icon: '✦', image: abayaImage },
  { name: 'الفساتين', icon: '◌', image: fasternImage },
  { name: 'البيجامات', icon: '☾', image: pajamasImage },
  { name: 'البدل', icon: '◇', image: suitsImage },
] as const

const sectionDetails: Record<string, { summary: string; items: string[] }> = {
  العبايات: {
    summary: 'قسم العبايات يحتوي على مجموعة من التصاميم المختلفة لتلائم كل مناسبة وذوق.',
    items: ['عباية رسمية', 'عباية عادية', 'عباية كلوش', 'عباية مطرزة', 'عباية مناسبات'],
  },
  الفساتين: {
    summary: 'قسم الفساتين يشمل تصاميم للسهرات والزيارات والمناسبات الخاصة.',
    items: ['فساتين أعياد', 'فساتين زيارات', 'فساتين مناسبات بناتية', 'فساتين مناسبات vip', 'فساتين محضر وزواج'],
  },
  البيجامات: {
    summary: 'قسم البيجامات يقدم قطعاً مريحة وأنيقة للنوم والاسترخاء.',
    items: ['قطعتين', 'ثلاثة قطع', 'فستان'],
  },
  البدل: {
    summary: 'قسم البدل يوفر خيارات رسمية وعملية تناسب الزيارات والعمل.',
    items: ['بدلة رسمية سروال', 'بدلة تنورة', 'بدلة زيارات'],
  },
}

export default function Sections({ categories, selectedSection, onSelectSection }: SectionsProps) {
  const detailsRef = useRef<HTMLElement>(null)
  const initialScrollGuard = useRef(true)

  useEffect(() => {
    if (initialScrollGuard.current) {
      initialScrollGuard.current = false
      return
    }

    detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [selectedSection])

  const displayCategories = (categories.length > 0 ? categories : defaultSectionCards).map((item) => {
    const fallback = defaultSectionCards.find((section) => section.name === item.name) ?? defaultSectionCards[0]
    const name = item.name

    return {
      name,
      icon: fallback.icon,
      img: getAssetUrl(item.image_url || fallback.image),
      description: item.description || sectionDetails[name]?.summary || 'قسم مميز من منتجات نون.',
    }
  })

  const selectedCategory = displayCategories.find((item) => item.name === selectedSection) ?? displayCategories[0]
  const details = sectionDetails[selectedCategory.name] ?? sectionDetails.العبايات

  return (
    <section className="bg-white px-5 py-24 lg:px-8">
      <SectionTitle eyebrow="أقسام نون" title="اختيارات كبيرة بتفاصيل مصممة" text="بطاقات فاخرة تقود العميلة مباشرة إلى نوع التصميم المناسب لها." />
      <div className="mx-auto grid max-w-7xl gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {displayCategories.map((category) => {
          const isActive = category.name === selectedSection
          return (
            <article
              key={category.name}
              className={`group relative h-[340px] overflow-hidden rounded-[2rem] bg-noon-cream shadow-xl shadow-[#4A2E1F]/5 transition duration-500 sm:h-[410px] ${
                isActive ? 'ring-4 ring-noon-sand/60' : 'hover:-translate-y-3 hover:shadow-2xl'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectSection(category.name)}
                className="absolute inset-0 z-10"
                aria-label={`فتح قسم ${category.name}`}
              />
              <img
                src={category.img}
                alt={`قسم ${category.name}`}
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B]/80 via-[#1B1B1B]/5 to-transparent" />
              <div className="absolute bottom-6 right-6 left-6 flex items-end justify-between">
                <h3 className="text-3xl font-bold text-white">{category.name}</h3>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/90 text-2xl text-noon-sand backdrop-blur">{category.icon}</span>
              </div>
            </article>
          )
        })}
      </div>

      <section ref={detailsRef} className="mt-12 rounded-[2.5rem] border border-noon-brown/10 bg-noon-cream p-8 shadow-xl shadow-[#4A2E1F]/5">
        <div className="flex flex-col gap-3 rounded-[2rem] bg-white p-8 shadow-lg shadow-[#4A2E1F]/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-noon-sand">تفاصيل القسم</p>
              <h2 className="mt-2 text-4xl font-bold">{selectedCategory.name}</h2>
            </div>
            <span className="rounded-full bg-noon-brown/10 px-4 py-2 text-sm font-bold text-noon-brown">اضغط على أي قسم لعرض المحتوى</span>
          </div>
          <p className="mt-4 text-noon-brown/75 leading-8">{selectedCategory.description}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {details.items.map((item) => (
              <div key={item} className="rounded-3xl bg-[#fffaf3] p-5 text-noon-ink shadow-sm shadow-[#4A2E1F]/5">
                <p className="font-bold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  )
}
