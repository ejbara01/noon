import { useEffect, useState } from 'react'
import abayaImage from '../imports/______.PNG'
import pajamasImage from '../imports/_______.PNG'
import suitsImage from '../imports/___.PNG'
import { createOrder, fetchContactSettings, fetchCustomizationOptions } from '../lib/api'
import { getEstimatedPrice } from '../lib/price'

type Category = {
  id: number
  name: string
  description: string
  options?: string[]
}

type ProductStudioProps = {
  categories: Category[]
  selectedCategory: string
  onSelectCategory?: (name: string) => void
}

const defaultCategoryOptions: Record<string, string[]> = {
  العبايات: ['عباية رسمية', 'عباية عادية', 'عباية كلوش', 'عباية مطرزة', 'عباية مناسبات'],
  البيجامات: ['قطعتين', 'ثلاثة قطع', 'فستان'],
  الفساتين: ['فساتين أعياد', 'فساتين زيارات', 'فساتين مناسبات بناتية', 'فساتين مناسبات vip', 'فساتين محضر وزواج'],
  البدل: ['بدلة رسمية سروال', 'بدلة تنورة', 'بدلة زيارات'],
}

const defaultCustomizationOptions = {
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['أسود', 'أبيض', 'ذهبي', 'بيج'],
  fabrics: ['باربي', 'كتان', 'حرير', 'مخمل / كاتفة'],
}

const fabricPreviewStyles: Record<string, string> = {
  باربي: 'bg-gradient-to-br from-[#f9f1e8] via-[#f4d7c0] to-[#d9b6a0]',
  'مخمل / كاتفة': 'bg-[#3f1d1b] bg-opacity-90',
  'كريب حرير': 'bg-gradient-to-br from-[#f4e3ca] to-[#e2c7a1]',
  أورجانزا: 'bg-gradient-to-br from-[#f7f2ec] to-[#ded1b8]',
  'كريب ملكي': 'bg-gradient-to-br from-[#f2e1d0] to-[#c7a68c]',
  حرير: 'bg-gradient-to-br from-[#f5ecdf] to-[#d8c1a8]',
  'قطن / ليكرا': 'bg-gradient-to-br from-[#ffffff] via-[#f4f0e8] to-[#d7c8b8]',
  ساتان: 'bg-gradient-to-br from-[#f9f0e7] to-[#d7bfa4]',
  تول: 'bg-[#f7f3f0] bg-opacity-80',
  جورجيت: 'bg-gradient-to-br from-[#f2e4d6] to-[#c9b6a0]',
  كتان: 'bg-gradient-to-br from-[#dad1c3] to-[#b9a794]',
  بوليستر: 'bg-[#d8d2c4] bg-opacity-80',
  'قماش رسمي': 'bg-gradient-to-br from-[#c8b59f] to-[#8f7d67]',
}

const fields = ['إضافة اسم للتطريز', 'رفع شعار أو صورة للطباعة', 'كتابة ملاحظات خاصة']

export default function ProductStudio({ categories, selectedCategory, onSelectCategory }: ProductStudioProps) {
  const categoryNames = categories.length > 0 ? categories.map((item) => item.name) : Object.keys(defaultCategoryOptions)
  const [category, setCategory] = useState(selectedCategory)
  const [contactSettings, setContactSettings] = useState({ whatsapp: 'https://wa.me/218946277998' })
  const [customizationOptions, setCustomizationOptions] = useState(defaultCustomizationOptions)
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerNote, setCustomerNote] = useState('')
  const [submittingOrder, setSubmittingOrder] = useState(false)
  const [selectedOption, setSelectedOption] = useState('')
  const [selectedFabric, setSelectedFabric] = useState(defaultCustomizationOptions.fabrics[0] ?? '')
  const [selectedColor, setSelectedColor] = useState(defaultCustomizationOptions.colors[0] ?? '')
  const [selectedSize, setSelectedSize] = useState(defaultCustomizationOptions.sizes[0] ?? '')

  const currentOptions = (() => {
    const matchedCategory = categories.find((item) => item.name === category)
    if (matchedCategory?.options?.length) {
      return matchedCategory.options
    }

    return defaultCategoryOptions[category] ?? []
  })()

  const currentFabrics = customizationOptions.fabrics
  const currentColors = customizationOptions.colors
  const currentSizes = customizationOptions.sizes
  const estimatedPrice = getEstimatedPrice({ category, option: selectedOption, fabric: selectedFabric })

  function getOptionsForCategory(nextCategory: string) {
    const matchedCategory = categories.find((item) => item.name === nextCategory)
    if (matchedCategory?.options?.length) {
      return matchedCategory.options
    }

    return defaultCategoryOptions[nextCategory] ?? []
  }

  function resetSelections(nextCategory: string) {
    const nextOptions = getOptionsForCategory(nextCategory)
    setCategory(nextCategory)
    setSelectedOption(nextOptions[0] ?? '')
    setSelectedFabric(customizationOptions.fabrics[0] ?? '')
    setSelectedColor(customizationOptions.colors[0] ?? '')
    setSelectedSize(customizationOptions.sizes[0] ?? '')
    if (typeof onSelectCategory === 'function') {
      try {
        onSelectCategory(nextCategory)
      } catch (e) {
        // ignore
      }
    }
  }

  useEffect(() => {
    async function loadContactSettings() {
      try {
        const data = await fetchContactSettings()
        setContactSettings({ whatsapp: data.whatsapp || 'https://wa.me/218946277998' })
      } catch {
        setContactSettings({ whatsapp: 'https://wa.me/218946277998' })
      }
    }

    async function loadCustomizationOptions() {
      try {
        const data = await fetchCustomizationOptions()
        setCustomizationOptions({
          sizes: data.sizes || defaultCustomizationOptions.sizes,
          colors: data.colors || defaultCustomizationOptions.colors,
          fabrics: data.fabrics || defaultCustomizationOptions.fabrics,
        })
      } catch {
        setCustomizationOptions(defaultCustomizationOptions)
      }
    }

    loadContactSettings()
    loadCustomizationOptions()
  }, [])

  useEffect(() => {
    if (categoryNames.length === 0) {
      return
    }

    const nextCategory = categoryNames.includes(selectedCategory) ? selectedCategory : (categoryNames[0] ?? '')
    if (category !== nextCategory) {
      resetSelections(nextCategory)
    }
  }, [category, categoryNames, selectedCategory])

  useEffect(() => {
    if (selectedOption && currentOptions.includes(selectedOption)) {
      return
    }

    setSelectedOption(currentOptions[0] ?? '')
  }, [currentOptions, selectedOption])

  async function handleOrderSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!customerName.trim() || !customerPhone.trim()) {
      window.alert('يرجى إدخال الاسم ورقم الهاتف أولًا')
      return
    }

    try {
      setSubmittingOrder(true)
      await createOrder({
        customer: customerName.trim(),
        item: `${category} / ${selectedOption}`,
        total: 'قيد التحديد',
        phone: customerPhone.trim(),
        status: 'جديد',
        notes: `اللون: ${selectedColor} • المقاس: ${selectedSize} • القماش: ${selectedFabric}${customerNote ? ` • ملاحظات: ${customerNote}` : ''}`,
      })

      const message = `أريد طلبًا مخصصًا:%0A- القسم: ${category}%0A- النوع: ${selectedOption}%0A- اللون: ${selectedColor}%0A- المقاس: ${selectedSize}%0A- القماش: ${selectedFabric}%0A- السعر التقريبي: ${estimatedPrice}%0A- الاسم: ${customerName.trim()}%0A- الهاتف: ${customerPhone.trim()}%0A- ملاحظات: ${customerNote || 'لا يوجد'}`
      const whatsappUrl = `${contactSettings.whatsapp}${contactSettings.whatsapp.includes('?') ? '&' : '?'}text=${message}`
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
      setCustomerName('')
      setCustomerPhone('')
      setCustomerNote('')
      window.alert('تم حفظ الطلب وإرساله عبر واتساب')
    } catch {
      window.alert('تعذر إرسال الطلب الآن، يرجى المحاولة لاحقًا')
    } finally {
      setSubmittingOrder(false)
    }
  }

  return (
    <section className="bg-[#1B1B1B] px-5 py-24 text-white lg:px-8 overflow-x-hidden">
      <div className="mx-auto grid w-full max-w-full gap-10 grid-cols-1 lg:grid-cols-2">
        <div>
          <p className="text-noon-sand">صفحة المنتج</p>
          <h2 className="mt-3 font-display text-5xl font-bold">استوديو تخصيص الطلب</h2>
          <p className="mt-5 leading-8 text-white/65">
            اختر القسم والنوع ثم حدد اللون والمقاس وأضف تفاصيل الطلب قبل الإرسال.
          </p>
          <div className="mt-6 rounded-[2rem] bg-white/5 p-5 text-noon-sand">
            <p className="text-sm">القسم الحالي:</p>
            <h3 className="mt-2 text-3xl font-bold text-white">{category}</h3>
            <p className="mt-3 text-sm text-white/70">{categories.find((item) => item.name === category)?.description || 'اختر نوعًا، لونًا، مقاسًا ونوع القماش المناسب لك.'}</p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white/80">
              <span className="font-semibold">الفئة المختارة الآن:</span> {category}
            </div>
            <div className="mt-3 rounded-2xl border border-noon-sand/20 bg-[#f5e4c1]/10 px-4 py-3 text-sm text-noon-sand">
              <span className="font-semibold">النوع المختار:</span> {selectedOption || 'اختر نوعًا'}
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-1">
            {[abayaImage, pajamasImage, suitsImage].map((i, idx) => (
              <img
                key={i}
                src={i}
                alt={`صورة منتج مخصصة ${idx + 1}`}
                className="h-40 w-full rounded-3xl bg-white object-cover object-top"
              />
            ))}
          </div>
        </div>

        <form onSubmit={handleOrderSubmit} className="rounded-[2rem] border border-white/10 bg-white/8 p-6 backdrop-blur">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm text-white/70">
              <span className="mb-2 block">اختر الفئة</span>
              <select
                value={category}
                onChange={(event) => {
                  const value = event.target.value
                  resetSelections(value)
                }}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-4 outline-none transition focus:border-noon-sand"
              >
                {categoryNames.map((item) => (
                  <option key={item} value={item} className="bg-[#1B1B1B] text-white">
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <div className="text-sm text-white/70">
              <span className="mb-2 block">اختر النوع</span>
              <div className="grid gap-2 rounded-2xl border border-white/10 bg-white/5 p-3 sm:grid-cols-2">
                {currentOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedOption(option)}
                    className={`rounded-2xl px-4 py-3 text-right text-sm transition ${selectedOption === option ? 'bg-noon-sand text-[#1B1B1B]' : 'bg-white/10 text-white hover:bg-white/20'}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-white/55">يمكنك تغيير الفئة والنوع من هنا مباشرة داخل الاستوديو.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="min-w-0 text-sm text-white/70">
              <span className="mb-2 block">اختر اللون</span>
              <select
                value={selectedColor}
                onChange={(event) => setSelectedColor(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-4 outline-none transition focus:border-noon-sand min-w-0"
              >
                {currentColors.map((color) => (
                  <option key={color} value={color} className="bg-[#1B1B1B] text-white">
                    {color}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm text-white/70">
              <span className="mb-2 block">اختر المقاس</span>
              <select
                value={selectedSize}
                onChange={(event) => setSelectedSize(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-4 outline-none transition focus:border-noon-sand"
              >
                {currentSizes.map((size) => (
                  <option key={size} value={size} className="bg-[#1B1B1B] text-white">
                    {size}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="text-sm text-white/70">
            <span className="mb-2 block">اختيار نوع القماش</span>
            <select
              value={selectedFabric}
              onChange={(event) => setSelectedFabric(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-4 outline-none transition focus:border-noon-sand"
            >
              {currentFabrics.map((fabric) => (
                <option key={fabric} value={fabric} className="bg-[#1B1B1B] text-white">
                  {fabric}
                </option>
              ))}
            </select>
            <div className="mt-4 flex flex-wrap items-center gap-3 overflow-x-auto">
              {currentFabrics.map((fabric) => (
                <div key={fabric} className="flex min-w-0 items-center gap-3 rounded-3xl border border-white/10 bg-white/10 px-3 py-2">
                  <span className={`h-10 w-10 rounded-3xl ${fabricPreviewStyles[fabric] ?? 'bg-[#ffffff]'}`} />
                  <span className="text-sm truncate">{fabric}</span>
                </div>
              ))}
            </div>
          </label>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-white/70">
              <span className="mb-2 block">الاسم</span>
              <input
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-4 outline-none transition focus:border-noon-sand"
                placeholder="أدخل اسم العميل"
              />
            </label>
            <label className="text-sm text-white/70">
              <span className="mb-2 block">رقم الهاتف</span>
              <input
                value={customerPhone}
                onChange={(event) => setCustomerPhone(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-4 outline-none transition focus:border-noon-sand"
                placeholder="مثال: 0912345678"
              />
            </label>
            <label className="text-sm text-white/70 sm:col-span-2">
              <span className="mb-2 block">ملاحظات خاصة</span>
              <textarea
                value={customerNote}
                onChange={(event) => setCustomerNote(event.target.value)}
                className="min-h-24 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-4 outline-none transition focus:border-noon-sand"
                placeholder="أضف أي تفاصيل تريدها"
              />
            </label>
          </div>

          <div className="mt-7 grid gap-4 rounded-3xl bg-white p-5 text-noon-ink md:grid-cols-[1.2fr_auto] md:items-center min-w-0">
            <div className="space-y-1 min-w-0">
              <p className="text-sm text-noon-brown/70">المختار:</p>
              <p className="font-bold truncate">{category} / {selectedOption}</p>
              <p className="text-sm text-noon-brown/70 truncate">{selectedColor} • {selectedSize} • {selectedFabric}</p>
              <p className="text-sm font-semibold text-[#25D366]">السعر التقريبي: {estimatedPrice}</p>
            </div>
            <button type="submit" disabled={submittingOrder} className="rounded-full bg-[#25D366] px-6 py-3 font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-70 min-w-0">
              {submittingOrder ? 'جارٍ الإرسال…' : 'طلب عبر واتساب'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
