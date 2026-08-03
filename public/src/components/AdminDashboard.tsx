import { useEffect, useMemo, useState, useRef } from 'react'
import {
  createCategory,
  createProduct,
  deleteCategory,
  deleteProduct,
  fetchCategories,
  fetchContactSettings,
  fetchCustomizationOptions,
  fetchOrders,
  fetchProducts,
  updateCategory,
  updateContactSettings,
  updateCustomizationOptions,
  updateOrder,
  updateProduct,
  updateAdminCredentials,
  uploadProductImage,
  getAssetUrl,
} from '../lib/api'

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

type Category = {
  id: number
  name: string
  description: string
  image_url?: string
  options?: string[]
}

type Order = {
  id: number
  customer: string
  item: string
  total: string
  status: string
  phone: string
  notes?: string
}

type Section = 'dashboard' | 'products' | 'categories' | 'orders' | 'settings'

const menu: Array<{ key: Section; label: string }> = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'products', label: 'إدارة المنتجات' },
  { key: 'categories', label: 'إدارة الأقسام' },
  { key: 'orders', label: 'إدارة الطلبات' },
  { key: 'settings', label: 'الإعدادات' },
]

const emptyProduct = {
  name: '',
  price: '',
  material: '',
  colors: '',
  sizes: '',
  description: '',
  image_url: '',
}

const defaultProductExamples = [
  'عباية رسمية - ملكي/باربي',
  'عباية عادية - كريب/باربي/أورجانزا',
  'عباية كلوش - ساتان',
  'عباية مطرزة - كريب ملكي + تطريز',
  'عباية مناسبات - كاب عرايس ساتان/كريب',
  'بيجامة قطعتين - قطن/ليكرا',
  'فساتين أعياد - ساتان/أورجانزا',
  'بدلة رسمية سروال',
]

const emptyCategory = {
  name: '',
  description: '',
  image_url: '',
  options: [] as string[],
}

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [contactForm, setContactForm] = useState({ whatsapp: '', facebook: '', tiktok: '', phone: '' })
  const [adminCredentialsForm, setAdminCredentialsForm] = useState({ email: '', password: '' })
  const [productForm, setProductForm] = useState(emptyProduct)
  const [customizationForm, setCustomizationForm] = useState({ sizes: ['S', 'M', 'L', 'XL'], colors: ['أسود', 'أبيض', 'ذهبي', 'بيج'], fabrics: ['باربي', 'كتان', 'حرير', 'مخمل / كاتفة'] })
  const [categoryForm, setCategoryForm] = useState(emptyCategory)
  const [editingProductId, setEditingProductId] = useState<number | null>(null)
  const [editingCategoryId, setEditingCategoryId] = useState<number | null>(null)
  const [activeSection, setActiveSection] = useState<Section>('dashboard')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [uploadingImage, setUploadingImage] = useState(false)
  const [lastUpdated, setLastUpdated] = useState('')
  const [bulkModalOpen, setBulkModalOpen] = useState(false)
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([])
  const [bulkMode, setBulkMode] = useState<'percent' | 'fixed'>('percent')
  const [bulkValue, setBulkValue] = useState('10')
  const importFileRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      setLoading(true)
      const [productsData, categoriesData, ordersData, contactSettingsData, customizationData] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
        fetchOrders(),
        fetchContactSettings(),
        fetchCustomizationOptions(),
      ])
      setProducts(productsData)
      setCategories(categoriesData)
      setOrders(ordersData)
      setLastUpdated(new Date().toLocaleString('ar-LY'))
      setContactForm({
        whatsapp: contactSettingsData.whatsapp || '',
        facebook: contactSettingsData.facebook || '',
        tiktok: contactSettingsData.tiktok || '',
        phone: contactSettingsData.phone || '',
      })
      setCustomizationForm({
        sizes: customizationData.sizes || ['S', 'M', 'L', 'XL'],
        colors: customizationData.colors || ['أسود', 'أبيض', 'ذهبي', 'بيج'],
        fabrics: customizationData.fabrics || ['باربي', 'كتان', 'حرير', 'مخمل / كاتفة'],
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحميل البيانات')
    } finally {
      setLoading(false)
    }
  }

  async function handleProductSubmit(event: React.FormEvent) {
    event.preventDefault()
    try {
      if (editingProductId) {
        const updated = await updateProduct(editingProductId, productForm)
        setProducts((current) => current.map((item) => (item.id === editingProductId ? updated : item)))
        setMessage('تم تحديث المنتج بنجاح')
      } else {
        const created = await createProduct(productForm)
        setProducts((current) => [created as Product, ...current])
        setMessage('تم إضافة المنتج بنجاح')
      }
      setProductForm(emptyProduct)
      setEditingProductId(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر حفظ المنتج')
    }
  }

  async function handleImageUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      setUploadingImage(true)
      const reader = new FileReader()
      reader.onloadend = async () => {
        const result = reader.result as string
        const uploaded = await uploadProductImage(result, file.name)
        setProductForm((current) => ({ ...current, image_url: uploaded.url }))
        setMessage('تم رفع الصورة بنجاح')
        setUploadingImage(false)
      }
      reader.readAsDataURL(file)
    } catch (err) {
      setUploadingImage(false)
      setError(err instanceof Error ? err.message : 'تعذر رفع الصورة')
    }
  }

  async function handleProductDelete(productId: number) {
    try {
      await deleteProduct(productId)
      setProducts((current) => current.filter((item) => item.id !== productId))
      setMessage('تم حذف المنتج بنجاح')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر حذف المنتج')
    }
  }

  function toggleSelectProduct(id: number) {
    setSelectedProductIds((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]))
  }

  async function applyBulkPriceUpdate() {
    if (selectedProductIds.length === 0) {
      setError('يرجى اختيار منتجات لتطبيق التعديل')
      return
    }

    const value = Number(bulkValue)
    if (!isFinite(value)) {
      setError('قيمة غير صحيحة')
      return
    }

    setLoading(true)
    try {
      for (const id of selectedProductIds) {
        const prod = products.find((p) => p.id === id)
        if (!prod) continue

        // try extract first numeric price from product.price
        const match = String(prod.price).match(/(\d+(?:[\.,]\d+)?)/)
        if (!match) continue
        const base = Number(match[1].replace(',', '.'))
        let next = base
        if (bulkMode === 'percent') {
          next = Math.round(base + (base * (value / 100)))
        } else {
          next = Math.round(base + value)
        }

        const suffix = String(prod.price).replace(match[0], '').trim()
        const newPrice = `${next}${suffix || ' د.ل'}`

        await updateProduct(id, { ...prod, price: newPrice })
      }

      // reload products
      const refreshed = await fetchProducts()
      setProducts(refreshed)
      setMessage('تم تحديث الأسعار بنجاح')
      setSelectedProductIds([])
      setBulkModalOpen(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ أثناء تحديث الأسعار')
    } finally {
      setLoading(false)
    }
  }

  function exportProductsCSV() {
    const header = ['id', 'name', 'price', 'material', 'colors', 'sizes', 'description', 'image_url']
    const rows = products.map((p) => [p.id, p.name, p.price, p.material, p.colors, p.sizes, (p.description || '').replace(/\n/g, ' '), p.image_url || ''])
    const csv = [header.join(','), ...rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `products-${Date.now()}.csv`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  async function handleImportCSVFile(file?: File) {
    const csvFile = file || importFileRef.current?.files?.[0]
    if (!csvFile) {
      setError('لم يتم اختيار ملف')
      return
    }

    try {
      setLoading(true)
      const text = await csvFile.text()
      const lines = text.split(/\r?\n/).filter((l) => l.trim())
      if (lines.length < 2) {
        setError('الملف فارغ أو غير صالح')
        return
      }

      const headers = lines[0].split(',').map((h) => h.replace(/"/g, '').trim())
      const entries = lines.slice(1).map((line) => {
        // basic CSV row parsing (handles quoted commas)
        const cells: string[] = []
        let cell = ''
        let inQuotes = false
        for (let i = 0; i < line.length; i++) {
          const ch = line[i]
          if (ch === '"') {
            if (inQuotes && line[i + 1] === '"') { cell += '"'; i++; continue }
            inQuotes = !inQuotes
            continue
          }
          if (ch === ',' && !inQuotes) { cells.push(cell); cell = ''; continue }
          cell += ch
        }
        cells.push(cell)
        const obj: Record<string, string> = {}
        headers.forEach((h, idx) => { obj[h] = (cells[idx] || '').trim() })
        return obj
      })

      for (const row of entries) {
        const id = row.id ? Number(row.id) : null
        const payload = {
          name: row.name || 'منتج من CSV',
          price: row.price || '0 د.ل',
          material: row.material || '',
          colors: row.colors || '',
          sizes: row.sizes || '',
          description: row.description || '',
          image_url: row.image_url || '',
        }

        if (id && products.some((p) => p.id === id)) {
          await updateProduct(id, payload)
        } else {
          await createProduct(payload)
        }
      }

      const refreshed = await fetchProducts()
      setProducts(refreshed)
      setMessage('تم استيراد CSV وتحديث المنتجات')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'فشل استيراد الملف')
    } finally {
      setLoading(false)
    }
  }

  function handleProductEdit(product: Product) {
    setEditingProductId(product.id)
    setProductForm({
      name: product.name,
      price: product.price,
      material: product.material,
      colors: product.colors,
      sizes: product.sizes,
      description: product.description,
      image_url: product.image_url,
    })
  }

  async function handleCategorySubmit(event: React.FormEvent) {
    event.preventDefault()
    try {
      const payload = {
        ...categoryForm,
        options: categoryForm.options || [],
      }

      if (editingCategoryId) {
        const updated = await updateCategory(editingCategoryId, payload)
        setCategories((current) => current.map((item) => (item.id === editingCategoryId ? updated : item)))
        setMessage('تم تحديث القسم بنجاح')
      } else {
        const created = await createCategory(payload)
        setCategories((current) => [created as Category, ...current])
        setMessage('تم إضافة القسم بنجاح')
      }
      setCategoryForm(emptyCategory)
      setEditingCategoryId(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر حفظ القسم')
    }
  }

  async function handleCategoryImageUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      setUploadingImage(true)
      const reader = new FileReader()
      reader.onloadend = async () => {
        const result = reader.result as string
        const uploaded = await uploadProductImage(result, file.name)
        setCategoryForm((current) => ({ ...current, image_url: uploaded.url }))
        setMessage('تم رفع صورة القسم بنجاح')
        setUploadingImage(false)
      }
      reader.readAsDataURL(file)
    } catch (err) {
      setUploadingImage(false)
      setError(err instanceof Error ? err.message : 'تعذر رفع صورة القسم')
    }
  }

  async function handleCategoryDelete(categoryId: number) {
    try {
      await deleteCategory(categoryId)
      setCategories((current) => current.filter((item) => item.id !== categoryId))
      setMessage('تم حذف القسم بنجاح')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر حذف القسم')
    }
  }

  function handleCategoryEdit(category: Category) {
    setEditingCategoryId(category.id)
    setCategoryForm({
      name: category.name,
      description: category.description,
      image_url: category.image_url || '',
      options: category.options || [],
    })
  }

  async function handleOrderStatusChange(orderId: number, status: string) {
    try {
      const updated = await updateOrder(orderId, { status })
      setOrders((current) => current.map((item) => (item.id === orderId ? updated : item)))
      setMessage('تم تحديث حالة الطلب بنجاح')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحديث الطلب')
    }
  }

  async function handleContactSubmit(event: React.FormEvent) {
    event.preventDefault()
    try {
      const updated = await updateContactSettings(contactForm)
      setContactForm({
        whatsapp: updated.whatsapp || '',
        facebook: updated.facebook || '',
        tiktok: updated.tiktok || '',
        phone: updated.phone || '',
      })
      setMessage('تم تحديث قنوات التواصل بنجاح')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحديث قنوات التواصل')
    }
  }

  async function handleCustomizationSubmit(event: React.FormEvent) {
    event.preventDefault()
    try {
      const updated = await updateCustomizationOptions(customizationForm)
      setCustomizationForm({
        sizes: updated.sizes || [],
        colors: updated.colors || [],
        fabrics: updated.fabrics || [],
      })
      setMessage('تم تحديث الخيارات بنجاح')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحديث الخيارات')
    }
  }

  async function handleAdminCredentialsSubmit(event: React.FormEvent) {
    event.preventDefault()

    if (!adminCredentialsForm.email.trim() || !adminCredentialsForm.password.trim()) {
      setError('يرجى إدخال البريد وكلمة المرور الجديدة')
      return
    }

    try {
      const updated = await updateAdminCredentials(adminCredentialsForm)
      setAdminCredentialsForm({ email: '', password: '' })
      setMessage(updated.message || 'تم تحديث بيانات الدخول بنجاح')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحديث بيانات الدخول')
    }
  }

  const stats = useMemo(() => [
    ['المنتجات', products.length.toString()],
    ['الأقسام', categories.length.toString()],
    ['الطلبات', orders.length.toString()],
    ['جديدة', orders.filter((order) => order.status === 'جديد').length.toString()],
  ], [categories.length, orders, products.length])

  const recentOrders = useMemo(() => orders.slice(0, 4), [orders])

  function renderDashboard() {
    return (
      <div>
        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((card) => (
            <div key={card[0]} className="rounded-3xl bg-noon-cream p-5">
              <p className="text-noon-brown/60">{card[0]}</p>
              <b className="mt-2 block text-3xl">{card[1]}</b>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-3xl border border-noon-brown/10 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-xl font-bold">لوحة تحكم حقيقية للموقع</h4>
              <p className="mt-2 text-sm text-noon-brown/70">كل تغيير تفعله هنا ينعكس مباشرةً على المحتوى الظاهر في الموقع.</p>
            </div>
            <span className="rounded-full bg-noon-cream px-4 py-2 text-sm font-semibold text-noon-brown">
              آخر تحديث: {lastUpdated || '—'}
            </span>
          </div>

          <div className="mt-5 grid gap-3 lg:grid-cols-2">
            <div className="rounded-2xl bg-[#faf7f2] p-4">
              <p className="text-sm font-semibold text-noon-brown/70">أحدث الطلبات</p>
              <div className="mt-3 space-y-2">
                {recentOrders.length > 0 ? recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-sm">
                    <span>{order.customer}</span>
                    <span className="text-noon-brown/60">{order.status}</span>
                  </div>
                )) : <p className="text-sm text-noon-brown/60">لا توجد طلبات بعد</p>}
              </div>
            </div>
            <div className="rounded-2xl bg-[#faf7f2] p-4">
              <p className="text-sm font-semibold text-noon-brown/70">التحديث المباشر</p>
              <ul className="mt-3 list-disc space-y-2 pr-5 text-sm text-noon-brown/70">
                <li>المنتجات التي تضيفها تظهر مباشرةً في الصفحة الرئيسية.</li>
                <li>الأقسام التي تنشئها تظهر في قسم الأقسام.</li>
                <li>الطلبات الجديدة تظهر فورًا في شاشة الطلبات.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }

  function renderProducts() {
    return (
      <div>
        <form onSubmit={handleProductSubmit} className="rounded-3xl border border-noon-brown/10 p-5">
          <h4 className="mb-4 text-xl font-bold">{editingProductId ? 'تعديل منتج' : 'إضافة منتج جديد'}</h4>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2 rounded-2xl border border-dashed border-noon-brown/20 bg-[#faf7f2] p-3 text-sm text-noon-brown/70">
              أمثلة سريعة: {defaultProductExamples.join(' • ')}
            </div>
            <input value={productForm.name} onChange={(event) => setProductForm({ ...productForm, name: event.target.value })} placeholder="اسم المنتج" className="rounded-2xl border border-noon-brown/10 px-4 py-3" />
            <input value={productForm.price} onChange={(event) => setProductForm({ ...productForm, price: event.target.value })} placeholder="السعر" className="rounded-2xl border border-noon-brown/10 px-4 py-3" />
            <input value={productForm.material} onChange={(event) => setProductForm({ ...productForm, material: event.target.value })} placeholder="المادة" className="rounded-2xl border border-noon-brown/10 px-4 py-3" />
            <input value={productForm.colors} onChange={(event) => setProductForm({ ...productForm, colors: event.target.value })} placeholder="الألوان" className="rounded-2xl border border-noon-brown/10 px-4 py-3" />
            <input value={productForm.sizes} onChange={(event) => setProductForm({ ...productForm, sizes: event.target.value })} placeholder="المقاسات" className="rounded-2xl border border-noon-brown/10 px-4 py-3" />
            <div className="md:col-span-2 rounded-2xl border border-noon-brown/10 p-3">
              <label className="mb-2 block text-sm font-bold">صورة المنتج</label>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full" />
              {productForm.image_url ? <p className="mt-2 text-sm text-green-600">تم اختيار صورة: {productForm.image_url}</p> : null}
              {uploadingImage ? <p className="mt-2 text-sm text-noon-brown/70">جارٍ رفع الصورة…</p> : null}
            </div>
            <textarea value={productForm.description} onChange={(event) => setProductForm({ ...productForm, description: event.target.value })} placeholder="الوصف" className="rounded-2xl border border-noon-brown/10 px-4 py-3 md:col-span-2" rows={3} />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="submit" className="rounded-full bg-noon-brown px-5 py-3 font-bold text-white">{editingProductId ? 'حفظ التعديل' : 'إضافة المنتج'}</button>
            {editingProductId ? <button type="button" onClick={() => { setEditingProductId(null); setProductForm(emptyProduct) }} className="rounded-full border border-noon-brown/20 px-5 py-3 font-bold">إلغاء</button> : null}
          </div>
        </form>

        <div className="mt-6 rounded-3xl border border-noon-brown/10 p-5">
          <div className="mb-4 flex justify-between">
            <b>قائمة المنتجات</b>
            <div className="flex items-center gap-3">
              <button onClick={() => setBulkModalOpen(true)} className="rounded-full border border-noon-brown/20 px-4 py-2 text-sm">محرر أسعار جماعي</button>
              <button onClick={exportProductsCSV} className="rounded-full border border-noon-brown/20 px-4 py-2 text-sm">تصدير CSV</button>
              <label className="rounded-full border border-noon-brown/20 px-4 py-2 text-sm cursor-pointer">
                استيراد CSV
                <input ref={(el) => (importFileRef.current = el)} onChange={() => handleImportCSVFile()} accept=".csv,text/csv" type="file" className="hidden" />
              </label>
              <span className="text-noon-sand">{loading ? 'جارٍ التحميل…' : `${products.length} منتج`}</span>
            </div>
          </div>
          <div className="space-y-3">
            {products.map((product) => (
              <div key={product.id} className="flex flex-col gap-3 rounded-2xl border border-noon-brown/10 p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-3">
                  <input type="checkbox" checked={selectedProductIds.includes(product.id)} onChange={() => toggleSelectProduct(product.id)} />
                  <div>
                    <b className="block">{product.name}</b>
                    <p className="text-sm text-noon-brown/70">{product.price} • {product.material}</p>
                    {product.image_url ? <img src={getAssetUrl(product.image_url)} alt={product.name} className="mt-2 h-16 w-16 rounded-xl object-cover" /> : null}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleProductEdit(product)} className="rounded-full border border-noon-brown/20 px-4 py-2 text-sm">تعديل</button>
                  <button onClick={() => handleProductDelete(product.id)} className="rounded-full bg-red-500 px-4 py-2 text-sm text-white">حذف</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  function renderCategories() {
    return (
      <div>
        <form onSubmit={handleCategorySubmit} className="rounded-3xl border border-noon-brown/10 p-5">
          <h4 className="mb-4 text-xl font-bold">{editingCategoryId ? 'تعديل قسم' : 'إضافة قسم جديد'}</h4>
          <div className="grid gap-4 md:grid-cols-2">
            <input value={categoryForm.name} onChange={(event) => setCategoryForm({ ...categoryForm, name: event.target.value })} placeholder="اسم القسم" className="rounded-2xl border border-noon-brown/10 px-4 py-3" />
            <div className="md:col-span-2 rounded-2xl border border-noon-brown/10 p-3">
              <label className="mb-2 block text-sm font-bold">صورة القسم</label>
              <input type="file" accept="image/*" onChange={handleCategoryImageUpload} className="w-full" />
              {categoryForm.image_url ? <p className="mt-2 text-sm text-green-600">تم اختيار صورة: {categoryForm.image_url}</p> : null}
              {uploadingImage ? <p className="mt-2 text-sm text-noon-brown/70">جارٍ رفع الصورة…</p> : null}
            </div>
            <input
              value={categoryForm.options.join(', ')}
              onChange={(event) => setCategoryForm({
                ...categoryForm,
                options: event.target.value.split(',').map((item) => item.trim()).filter(Boolean),
              })}
              placeholder="الخيارات (افصل بينها بفاصلة)"
              className="rounded-2xl border border-noon-brown/10 px-4 py-3 md:col-span-2"
            />
            <textarea value={categoryForm.description} onChange={(event) => setCategoryForm({ ...categoryForm, description: event.target.value })} placeholder="وصف القسم" className="rounded-2xl border border-noon-brown/10 px-4 py-3 md:col-span-2" rows={3} />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="submit" className="rounded-full bg-noon-brown px-5 py-3 font-bold text-white">{editingCategoryId ? 'حفظ التعديل' : 'إضافة القسم'}</button>
            {editingCategoryId ? <button type="button" onClick={() => { setEditingCategoryId(null); setCategoryForm(emptyCategory) }} className="rounded-full border border-noon-brown/20 px-5 py-3 font-bold">إلغاء</button> : null}
          </div>
        </form>

        <div className="mt-6 rounded-3xl border border-noon-brown/10 p-5">
          <div className="mb-4 flex justify-between">
            <b>قائمة الأقسام</b>
            <span className="text-noon-sand">{categories.length} قسم</span>
          </div>
          <div className="space-y-3">
            {categories.map((category) => (
              <div key={category.id} className="flex flex-col gap-3 rounded-2xl border border-noon-brown/10 p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-3">
                  {category.image_url ? <img src={getAssetUrl(category.image_url)} alt={category.name} className="h-16 w-16 rounded-xl object-cover" /> : null}
                  <div>
                    <b className="block">{category.name}</b>
                    <p className="text-sm text-noon-brown/70">{category.description}</p>
                    {category.options && category.options.length > 0 ? <p className="mt-2 text-xs text-noon-brown/60">الخيارات: {category.options.join(' • ')}</p> : null}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleCategoryEdit(category)} className="rounded-full border border-noon-brown/20 px-4 py-2 text-sm">تعديل</button>
                  <button onClick={() => handleCategoryDelete(category.id)} className="rounded-full bg-red-500 px-4 py-2 text-sm text-white">حذف</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  function renderOrders() {
    return (
      <div>
        <div className="rounded-3xl border border-noon-brown/10 p-5">
          <div className="mb-4 flex justify-between">
            <b>قائمة الطلبات</b>
            <span className="text-noon-sand">{orders.length} طلب</span>
          </div>
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="rounded-2xl border border-noon-brown/10 p-4">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <b className="block">{order.customer}</b>
                    <p className="text-sm text-noon-brown/70">{order.item} • {order.total}</p>
                    <p className="text-sm text-noon-brown/70">{order.phone}</p>
                    {order.notes ? <p className="text-sm text-noon-brown/60">{order.notes}</p> : null}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-noon-cream px-3 py-1 text-sm">{order.status}</span>
                    <button onClick={() => handleOrderStatusChange(order.id, 'جديد')} className="rounded-full border border-noon-brown/20 px-3 py-2 text-sm">جديد</button>
                    <button onClick={() => handleOrderStatusChange(order.id, 'قيد التنفيذ')} className="rounded-full border border-noon-brown/20 px-3 py-2 text-sm">قيد التنفيذ</button>
                    <button onClick={() => handleOrderStatusChange(order.id, 'مكتمل')} className="rounded-full border border-noon-brown/20 px-3 py-2 text-sm">مكتمل</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  function renderSettings() {
    return (
      <div className="rounded-3xl border border-noon-brown/10 p-5">
        <h4 className="text-xl font-bold">الإعدادات</h4>
        <p className="mt-2 text-sm text-noon-brown/70">يمكنك تعديل قنوات التواصل التي تظهر للزبون في قسم “تواصل معنا”.</p>

        <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
          <input value={contactForm.whatsapp} onChange={(event) => setContactForm({ ...contactForm, whatsapp: event.target.value })} placeholder="رابط واتساب" className="w-full rounded-2xl border border-noon-brown/10 px-4 py-3" />
          <input value={contactForm.facebook} onChange={(event) => setContactForm({ ...contactForm, facebook: event.target.value })} placeholder="رابط فيسبوك" className="w-full rounded-2xl border border-noon-brown/10 px-4 py-3" />
          <input value={contactForm.tiktok} onChange={(event) => setContactForm({ ...contactForm, tiktok: event.target.value })} placeholder="رابط تيك توك" className="w-full rounded-2xl border border-noon-brown/10 px-4 py-3" />
          <input value={contactForm.phone} onChange={(event) => setContactForm({ ...contactForm, phone: event.target.value })} placeholder="رقم الهاتف" className="w-full rounded-2xl border border-noon-brown/10 px-4 py-3" />
          <button type="submit" className="rounded-full bg-noon-brown px-5 py-3 font-bold text-white">حفظ قنوات التواصل</button>
        </form>

        <form onSubmit={handleAdminCredentialsSubmit} className="mt-8 rounded-3xl border border-noon-brown/10 bg-[#fff8ee] p-5">
          <h5 className="text-lg font-bold">تغيير بيانات الدخول للوحة التحكم</h5>
          <p className="mt-2 text-sm text-noon-brown/70">استخدم هذا النموذج لتغيير البريد الإلكتروني وكلمة المرور التي تستخدمها للدخول إلى لوحة الإدارة.</p>

          <div className="mt-4 space-y-4">
            <input
              value={adminCredentialsForm.email}
              onChange={(event) => setAdminCredentialsForm({ ...adminCredentialsForm, email: event.target.value })}
              type="email"
              placeholder="البريد الجديد"
              className="w-full rounded-2xl border border-noon-brown/10 px-4 py-3"
            />
            <input
              value={adminCredentialsForm.password}
              onChange={(event) => setAdminCredentialsForm({ ...adminCredentialsForm, password: event.target.value })}
              type="password"
              placeholder="كلمة المرور الجديدة"
              className="w-full rounded-2xl border border-noon-brown/10 px-4 py-3"
            />
          </div>

          <button type="submit" className="mt-5 rounded-full bg-noon-brown px-5 py-3 font-bold text-white">تحديث بيانات الدخول</button>
        </form>

        <form onSubmit={handleCustomizationSubmit} className="mt-8 rounded-3xl border border-noon-brown/10 bg-[#faf7f2] p-5">
          <h5 className="text-lg font-bold">إدارة الأنواع والمقاسات والأقمشة</h5>
          <p className="mt-2 text-sm text-noon-brown/70">تعديل القيم التي تظهر في استوديو الطلب قبل اختيار القماش.</p>

          <div className="mt-4 space-y-4">
            <label className="block text-sm font-semibold">
              <span className="mb-2 block">المقاسات</span>
              <input
                value={customizationForm.sizes.join(', ')}
                onChange={(event) => setCustomizationForm({ ...customizationForm, sizes: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })}
                placeholder="مثال: S, M, L, XL"
                className="w-full rounded-2xl border border-noon-brown/10 px-4 py-3"
              />
            </label>

            <label className="block text-sm font-semibold">
              <span className="mb-2 block">الألوان</span>
              <input
                value={customizationForm.colors.join(', ')}
                onChange={(event) => setCustomizationForm({ ...customizationForm, colors: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })}
                placeholder="مثال: أسود, أبيض, ذهبي"
                className="w-full rounded-2xl border border-noon-brown/10 px-4 py-3"
              />
            </label>

            <label className="block text-sm font-semibold">
              <span className="mb-2 block">الأقمشة</span>
              <input
                value={customizationForm.fabrics.join(', ')}
                onChange={(event) => setCustomizationForm({ ...customizationForm, fabrics: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })}
                placeholder="مثال: باربي, كتان, حرير"
                className="w-full rounded-2xl border border-noon-brown/10 px-4 py-3"
              />
            </label>
          </div>

          <button type="submit" className="mt-5 rounded-full bg-noon-brown px-5 py-3 font-bold text-white">حفظ الخيارات</button>
        </form>
      </div>
    )
  }

  return (
    <section className="bg-white px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-noon-brown/10 bg-[#faf7f2] p-4 shadow-2xl shadow-[#4A2E1F]/8">
        <div className="grid overflow-hidden rounded-[2rem] bg-white lg:grid-cols-[270px_1fr]">
          <aside className="bg-noon-brown p-6 text-white">
            <h2 className="mb-6 text-2xl font-bold">لوحة تحكم نون</h2>
            <div className="grid gap-2">
              {menu.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveSection(item.key)}
                  className={`rounded-2xl px-4 py-3 text-right transition ${activeSection === item.key ? 'bg-noon-sand text-noon-ink' : 'hover:bg-white/10'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </aside>

          <div className="p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-3xl font-bold">
                {activeSection === 'products' && 'إدارة المنتجات'}
                {activeSection === 'categories' && 'إدارة الأقسام'}
                {activeSection === 'orders' && 'إدارة الطلبات'}
                {activeSection === 'settings' && 'الإعدادات'}
                {activeSection === 'dashboard' && 'نظرة عامة'}
              </h3>
              <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-700">متصل ب API</span>
            </div>

            {error ? <p className="mb-4 text-sm text-red-500">{error}</p> : null}
            {message ? <p className="mb-4 text-sm text-green-600">{message}</p> : null}

            {activeSection === 'dashboard' && renderDashboard()}
            {activeSection === 'products' && renderProducts()}
            {activeSection === 'categories' && renderCategories()}
            {activeSection === 'orders' && renderOrders()}
            {activeSection === 'settings' && renderSettings()}
            {/* Bulk Price Modal */}
            {bulkModalOpen ? (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                <div className="w-full max-w-md rounded-2xl bg-white p-6 text-noon-ink">
                  <h4 className="text-lg font-bold">محرر الأسعار الجماعي</h4>
                  <p className="mt-2 text-sm text-noon-brown/70">تطبيق تعديل على {selectedProductIds.length} منتجًا</p>
                  <div className="mt-4 space-y-3">
                    <div>
                      <label className="block text-sm">نوع التعديل</label>
                      <select value={bulkMode} onChange={(e) => setBulkMode(e.target.value as any)} className="w-full rounded-2xl border px-3 py-2">
                        <option value="percent">نسبة مئوية</option>
                        <option value="fixed">مبلغ ثابت</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm">القيمة (مثال: 10 يعني +10% أو +10 د.ل)</label>
                      <input value={bulkValue} onChange={(e) => setBulkValue(e.target.value)} className="w-full rounded-2xl border px-3 py-2" />
                    </div>
                    <div className="flex gap-2">
                      <button onClick={applyBulkPriceUpdate} className="rounded-full bg-noon-brown px-4 py-2 text-white">تطبيق التعديل</button>
                      <button onClick={() => setBulkModalOpen(false)} className="rounded-full border px-4 py-2">إلغاء</button>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
