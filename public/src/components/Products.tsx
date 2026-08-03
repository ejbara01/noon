import { useEffect, useState } from 'react'
import SectionTitle from './SectionTitle'
import { fetchContactSettings, fetchProducts, getAssetUrl } from '../lib/api'

const defaultContactSettings = {
  whatsapp: 'https://wa.me/218946277998',
}

type Product = {
  id: number
  name: string
  price: string
  material: string
  colors: string
  sizes: string
  description: string
  image_url: string
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const [contactSettings, setContactSettings] = useState(defaultContactSettings)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProducts() {
      try {
        const [productsData, settingsData] = await Promise.all([fetchProducts(), fetchContactSettings()])
        setProducts(productsData)
        setContactSettings({ whatsapp: settingsData.whatsapp || defaultContactSettings.whatsapp })
      } catch (err) {
        setError(err instanceof Error ? err.message : 'تعذر تحميل المنتجات')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const featuredProducts = products.slice(0, 2)

  return (
    <section id="products" className="bg-white px-5 py-24 lg:px-8">
      <SectionTitle
        eyebrow="منتجات مختارة"
        title="Cards فاخرة جاهزة للطلب"
        text="كل بطاقة تحتوي بيانات المنتج الأساسية وزر طلب واتساب واضح."
      />

      {loading ? (
        <p className="mx-auto mt-8 max-w-7xl text-center text-noon-brown/70">جارٍ تحميل المنتجات…</p>
      ) : error ? (
        <p className="mx-auto mt-8 max-w-7xl text-center text-red-500">{error}</p>
      ) : products.length === 0 ? (
        <div className="mx-auto mt-8 max-w-7xl rounded-[2rem] border border-dashed border-noon-brown/20 bg-noon-cream p-8 text-center text-noon-brown/70">
          لا توجد منتجات منشورة حاليًا. أضف منتجات جديدة من لوحة التحكم لتظهر هنا.
        </div>
      ) : (
        <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-2">
          {featuredProducts.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-[2.2rem] border border-noon-brown/10 bg-gradient-to-br from-[#fffdf9] via-white to-[#f7efe3] shadow-[0_25px_60px_-25px_rgba(74,46,31,0.35)] transition duration-300 hover:-translate-y-2"
            >
              <div className="overflow-hidden">
                <img
                  src={product.image_url ? getAssetUrl(product.image_url) : '/uploads/default-product.jpg'}
                  alt={product.name}
                  className="h-80 w-full bg-noon-cream object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-noon-brown/60">منتج مختار</p>
                    <h3 className="mt-2 text-2xl font-bold text-noon-ink">{product.name}</h3>
                  </div>
                  <span className="rounded-full bg-noon-cream px-4 py-2 text-sm font-bold text-noon-brown">{product.price}</span>
                </div>
                <p className="text-sm leading-7 text-noon-brown/70">{product.description || 'منتج فاخر جاهز للتخصيص والطلب عبر واتساب.'}</p>
                <dl className="mt-5 grid gap-2 rounded-2xl bg-white/80 p-4 text-sm text-noon-brown/70">
                  <div className="flex items-center justify-between"><span>القماش</span><b>{product.material}</b></div>
                  <div className="flex items-center justify-between"><span>الألوان</span><b>{product.colors}</b></div>
                  <div className="flex items-center justify-between"><span>المقاسات</span><b>{product.sizes}</b></div>
                </dl>
                <a
                  href={`${contactSettings.whatsapp}${contactSettings.whatsapp.includes('?') ? '&' : '?'}text=${encodeURIComponent(`أريد طلب المنتج: ${product.name} - ${product.price}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex w-full items-center justify-center rounded-full bg-noon-brown py-4 font-bold text-white transition hover:bg-noon-sand hover:text-noon-ink"
                >
                  اطلب عبر واتساب
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
