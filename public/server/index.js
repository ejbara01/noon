import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { Pool } from 'pg'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

dotenv.config()

const app = express()
const port = Number(process.env.PORT || 3001)
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const uploadDir = path.join(__dirname, '../public/uploads')
const adminAuthFile = path.join(__dirname, 'admin-auth.json')

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

let adminCredentials = {
  email: process.env.ADMIN_EMAIL || 'admin@noon.ly',
  password: process.env.ADMIN_PASSWORD || 'admin123',
}

function loadAdminCredentials() {
  try {
    if (fs.existsSync(adminAuthFile)) {
      const fileContent = fs.readFileSync(adminAuthFile, 'utf8').trim()
      if (fileContent) {
        const parsed = JSON.parse(fileContent)
        if (parsed?.email && parsed?.password) {
          adminCredentials = {
            email: parsed.email,
            password: parsed.password,
          }
        }
      }
    }
  } catch (error) {
    console.warn('Unable to load admin credentials from file:', error.message)
  }

  if (process.env.ADMIN_EMAIL || process.env.ADMIN_PASSWORD) {
    adminCredentials = {
      email: process.env.ADMIN_EMAIL || adminCredentials.email,
      password: process.env.ADMIN_PASSWORD || adminCredentials.password,
    }
  }

  return adminCredentials
}

function saveAdminCredentials(nextCredentials) {
  adminCredentials = {
    email: nextCredentials.email || adminCredentials.email,
    password: nextCredentials.password || adminCredentials.password,
  }

  process.env.ADMIN_EMAIL = adminCredentials.email
  process.env.ADMIN_PASSWORD = adminCredentials.password

  fs.writeFileSync(adminAuthFile, JSON.stringify(adminCredentials, null, 2), 'utf8')
  return adminCredentials
}

loadAdminCredentials()

app.use(cors({ origin: true }))
app.use(express.json({ limit: '10mb' }))
app.use('/uploads', express.static(uploadDir))

const staticDir = path.join(__dirname, '../dist')
if (fs.existsSync(staticDir)) {
  app.use(express.static(staticDir))
}

const defaultContactSettings = {
  whatsapp: 'https://wa.me/218946277998',
  facebook: 'https://www.facebook.com/share/1HTbM5ZUYU/?mibextid=wwXIfr',
  tiktok: 'https://www.tiktok.com',
  phone: '0946277998',
}

const defaultCategories = [
  {
    id: 1,
    name: 'العبايات',
    description: 'قسم العبايات يحتوي على مجموعة من التصاميم المختلفة لتلائم كل مناسبة وذوق.',
    image_url: '',
    options: ['عباية رسمية', 'عباية عادية', 'عباية كلوش', 'عباية مطرزة', 'عباية مناسبات'],
  },
  {
    id: 2,
    name: 'الفساتين',
    description: 'قسم الفساتين يشمل تصاميم للسهرات والزيارات والمناسبات الخاصة.',
    image_url: '',
    options: ['فساتين أعياد', 'فساتين زيارات', 'فساتين مناسبات بناتية', 'فساتين مناسبات vip', 'فساتين محضر وزواج'],
  },
  {
    id: 3,
    name: 'البيجامات',
    description: 'قسم البيجامات يقدم قطعاً مريحة وأنيقة للنوم والاسترخاء.',
    image_url: '',
    options: ['قطعتين', 'ثلاثة قطع', 'فستان'],
  },
  {
    id: 4,
    name: 'البدل',
    description: 'قسم البدل يوفر خيارات رسمية وعملية تناسب الزيارات والعمل.',
    image_url: '',
    options: ['بدلة رسمية سروال', 'بدلة تنورة', 'بدلة زيارات'],
  },
]

const defaultProducts = [
  { id: 101, name: 'عباية رسمية - ملكي/باربي', price: '480/500 د.ل', material: 'قماش ملكي أو باربي', colors: 'متعدد', sizes: 'مقاس حر', description: 'عباية رسمية مع اختيار القماش الملكي أو الباربي بسعر 480/500', image_url: '' },
  { id: 102, name: 'عباية رسمية - مخمل', price: '450 د.ل', material: 'مخمل', colors: 'متعدد', sizes: 'مقاس حر', description: 'عباية رسمية بقماش مخمل', image_url: '' },
  { id: 103, name: 'عباية عادية - كريب/باربي/أورجانزا', price: '300 د.ل', material: 'كريب باربي أو أورجانزا', colors: 'متعدد', sizes: 'مقاس حر', description: 'عباية عادية بدون إضافات', image_url: '' },
  { id: 104, name: 'عباية كلوش - كريب ملكي/باربي', price: '490 د.ل', material: 'كريب ملكي أو باربي', colors: 'متعدد', sizes: 'مقاس حر', description: 'عباية كلوش بقماش كريب ملكي أو باربي', image_url: '' },
  { id: 105, name: 'عباية كلوش - ساتان', price: '540 د.ل', material: 'ساتان', colors: 'متعدد', sizes: 'مقاس حر', description: 'عباية كلوش بقماش ساتان', image_url: '' },
  { id: 106, name: 'عباية كلوش - مخمل', price: '450 د.ل', material: 'مخمل', colors: 'متعدد', sizes: 'مقاس حر', description: 'عباية كلوش بقماش مخمل', image_url: '' },
  { id: 107, name: 'عباية مطرزة - كريب ملكي + تطريز', price: '700 د.ل', material: 'كريب ملكي + تطريز', colors: 'متعدد', sizes: 'مقاس حر', description: 'عباية مطرزة بتطريز', image_url: '' },
  { id: 108, name: 'عباية مطرزة - ساتان أمريكي + تطريز', price: '750 د.ل', material: 'ساتان أمريكي + تطريز', colors: 'متعدد', sizes: 'مقاس حر', description: 'عباية مطرزة بساتان أمريكي', image_url: '' },
  { id: 109, name: 'عباية مطرزة - قماش مطرز أكمام', price: '900 د.ل', material: 'قماش مطرز', colors: 'متعدد', sizes: 'مقاس حر', description: 'عباية مطرزة بأكمام مطرزة', image_url: '' },
  { id: 110, name: 'عباية مناسبات - كاب عرايس ساتان/كريب', price: '800/1000 د.ل', material: 'ساتان أو كريب', colors: 'متعدد', sizes: 'مقاس حر', description: 'كاب عرايس بقماش ساتان أو كريب', image_url: '' },
  { id: 111, name: 'عباية مناسبات - قماش مطرز كامل', price: '1200 د.ل', material: 'قماش مطرز كامل', colors: 'متعدد', sizes: 'مقاس حر', description: 'عباية مناسبات بقماش مطرز كامل', image_url: '' },
  { id: 112, name: 'بيجامة قطعتين - قطن/ليكرا', price: '150 د.ل', material: 'قطن أو ليكرا', colors: 'متعدد', sizes: 'قطعتين', description: 'بيجامة قطعتين بقماش قطن أو ليكرا', image_url: '' },
  { id: 113, name: 'بيجامة ثلاثة قطع - قطن/ليكرا', price: '180 د.ل', material: 'قطن أو ليكرا', colors: 'متعدد', sizes: 'ثلاثة قطع', description: 'بيجامة ثلاثة قطع بقماش قطن أو ليكرا', image_url: '' },
  { id: 114, name: 'فستان - قطن/ليكرا', price: '150 د.ل', material: 'قطن أو ليكرا', colors: 'متعدد', sizes: 'فستان', description: 'فستان بقماش قطن أو ليكرا', image_url: '' },
  { id: 115, name: 'بيجامة قطعتين - حرير', price: '200 د.ل', material: 'حرير', colors: 'متعدد', sizes: 'قطعتين', description: 'بيجامة قطعتين بقماش حرير', image_url: '' },
  { id: 116, name: 'بيجامة ثلاثة قطع - حرير', price: '250 د.ل', material: 'حرير', colors: 'متعدد', sizes: 'ثلاثة قطع', description: 'بيجامة ثلاثة قطع بقماش حرير', image_url: '' },
  { id: 117, name: 'فستان - حرير', price: '170 د.ل', material: 'حرير', colors: 'متعدد', sizes: 'فستان', description: 'فستان بقماش حرير', image_url: '' },
  { id: 118, name: 'فساتين أعياد - ساتان/أورجانزا', price: '350 د.ل', material: 'ساتان أو أورجانزا', colors: 'متعدد', sizes: 'مقاس حر', description: 'فساتين أعياد', image_url: '' },
  { id: 119, name: 'فساتين زيارات - ساتان/أورجانزا', price: '400 د.ل', material: 'ساتان أو أورجانزا', colors: 'متعدد', sizes: 'مقاس حر', description: 'فساتين زيارات', image_url: '' },
  { id: 120, name: 'فساتين مناسبات بناتية - ساتان/أورجانزا', price: '500 د.ل', material: 'ساتان أو أورجانزا', colors: 'متعدد', sizes: 'مقاس حر', description: 'فساتين مناسبات بناتية', image_url: '' },
  { id: 121, name: 'فساتين مناسبات vip - ساتان/أورجانزا', price: '800 د.ل', material: 'ساتان أو أورجانزا', colors: 'متعدد', sizes: 'مقاس حر', description: 'فساتين مناسبات vip', image_url: '' },
  { id: 122, name: 'فساتين محضر وزواج - ساتان/أورجانزا', price: '1000 د.ل', material: 'ساتان أو أورجانزا', colors: 'متعدد', sizes: 'مقاس حر', description: 'فساتين محضر وزواج', image_url: '' },
  { id: 123, name: 'فساتين أعياد - مطرزة', price: '500 د.ل', material: 'قماش مطرز', colors: 'متعدد', sizes: 'مقاس حر', description: 'فساتين أعياد مطرزة', image_url: '' },
  { id: 124, name: 'فساتين زيارات - مطرزة', price: '650 د.ل', material: 'قماش مطرز', colors: 'متعدد', sizes: 'مقاس حر', description: 'فساتين زيارات مطرزة', image_url: '' },
  { id: 125, name: 'فساتين مناسبات بناتية - مطرزة', price: '750 د.ل', material: 'قماش مطرز', colors: 'متعدد', sizes: 'مقاس حر', description: 'فساتين مناسبات بناتية مطرزة', image_url: '' },
  { id: 126, name: 'فساتين مناسبات vip - مطرزة', price: '1000 د.ل', material: 'قماش مطرز', colors: 'متعدد', sizes: 'مقاس حر', description: 'فساتين مناسبات vip مطرزة', image_url: '' },
  { id: 127, name: 'فساتين محضر وزواج - مطرزة', price: '1300 د.ل', material: 'قماش مطرز', colors: 'متعدد', sizes: 'مقاس حر', description: 'فساتين محضر وزواج مطرزة', image_url: '' },
  { id: 128, name: 'بدلة رسمية سروال', price: '550 د.ل', material: 'قماش رسمي', colors: 'متعدد', sizes: 'مقاس حر', description: 'بدلة رسمية سروال', image_url: '' },
  { id: 129, name: 'بدلة تنورة', price: '550 د.ل', material: 'قماش رسمي', colors: 'متعدد', sizes: 'مقاس حر', description: 'بدلة تنورة', image_url: '' },
  { id: 130, name: 'بدلة زيارات', price: '600 د.ل', material: 'قماش رسمي', colors: 'متعدد', sizes: 'مقاس حر', description: 'بدلة زيارات', image_url: '' },
]

let products = defaultProducts.map((item) => ({ ...item }))
let categories = defaultCategories.map((item) => ({ ...item }))
let orders = []
let contactSettings = { ...defaultContactSettings }
let customizationOptions = {
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['أسود', 'أبيض', 'ذهبي', 'بيج'],
  fabrics: ['باربي', 'كتان', 'حرير', 'مخمل / كاتفة'],
}
let dbReady = false

const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL })
  : null

async function initializeDatabase() {
  if (!pool) {
    return
  }

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        price TEXT NOT NULL,
        material TEXT,
        colors TEXT,
        sizes TEXT,
        description TEXT,
        image_url TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT,
        image_url TEXT,
        options TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        customer TEXT NOT NULL,
        item TEXT NOT NULL,
        total TEXT NOT NULL,
        phone TEXT,
        status TEXT DEFAULT 'جديد',
        created_at TIMESTAMP DEFAULT NOW()
      )
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      )
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS customization_options (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      )
    `)

    const productRows = await pool.query('SELECT * FROM products ORDER BY id ASC')
    if (productRows.rows.length > 0) {
      products = productRows.rows.map((row) => ({ ...row, id: row.id }))
    } else {
      products = []
    }

    const categoryRows = await pool.query('SELECT * FROM categories ORDER BY id ASC')
    if (categoryRows.rows.length > 0) {
      categories = categoryRows.rows.map((row) => ({
        ...row,
        id: row.id,
        image_url: row.image_url || '',
        options: row.options ? JSON.parse(row.options) : [],
      }))
    } else {
      categories = defaultCategories.map((item) => ({ ...item }))
    }

    const orderRows = await pool.query('SELECT * FROM orders ORDER BY id ASC')
    if (orderRows.rows.length > 0) {
      orders = orderRows.rows.map((row) => ({ ...row, id: row.id }))
    } else {
      orders = []
    }

    const settingsRows = await pool.query('SELECT key, value FROM site_settings')
    if (settingsRows.rows.length > 0) {
      contactSettings = settingsRows.rows.reduce((acc, row) => {
        acc[row.key] = row.value
        return acc
      }, {})
    } else {
      await pool.query(`
        INSERT INTO site_settings (key, value) VALUES
          ('whatsapp', $1),
          ('facebook', $2),
          ('tiktok', $3),
          ('phone', $4)
      `, [defaultContactSettings.whatsapp, defaultContactSettings.facebook, defaultContactSettings.tiktok, defaultContactSettings.phone])
      const settings = await pool.query('SELECT key, value FROM site_settings')
      contactSettings = settings.rows.reduce((acc, row) => {
        acc[row.key] = row.value
        return acc
      }, {})
    }

    const customizationRows = await pool.query('SELECT key, value FROM customization_options')
    if (customizationRows.rows.length > 0) {
      customizationOptions = customizationRows.rows.reduce((acc, row) => {
        acc[row.key] = JSON.parse(row.value)
        return acc
      }, {})
    } else {
      await pool.query(`
        INSERT INTO customization_options (key, value) VALUES
          ('sizes', $1),
          ('colors', $2),
          ('fabrics', $3)
      `, [JSON.stringify(customizationOptions.sizes), JSON.stringify(customizationOptions.colors), JSON.stringify(customizationOptions.fabrics)])
    }

    dbReady = true
    console.log('PostgreSQL connected successfully')
  } catch (error) {
    console.warn('PostgreSQL not available, running in fallback mode:', error.message)
  }
}

async function syncProductsToDatabase(productList) {
  if (!pool || !dbReady) {
    products = productList
    return
  }

  const existing = await pool.query('SELECT id FROM products ORDER BY id ASC')
  const ids = existing.rows.map((row) => row.id)
  const nextIds = new Set(ids)

  for (const product of productList) {
    if (product.id && nextIds.has(product.id)) {
      await pool.query(
        `UPDATE products
         SET name = $1, price = $2, material = $3, colors = $4, sizes = $5, description = $6, image_url = $7
         WHERE id = $8`,
        [product.name, product.price, product.material, product.colors, product.sizes, product.description, product.image_url || '', product.id],
      )
    } else {
      const inserted = await pool.query(
        `INSERT INTO products (name, price, material, colors, sizes, description, image_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
        [product.name, product.price, product.material, product.colors, product.sizes, product.description, product.image_url || ''],
      )
      product.id = inserted.rows[0].id
    }
  }

  const productIds = productList.map((item) => item.id).filter(Boolean)
  if (productIds.length > 0) {
    await pool.query(`DELETE FROM products WHERE id NOT IN (${productIds.map((_, index) => `$${index + 1}`).join(', ')})`, productIds)
  }

  products = productList
}

async function syncCategoriesToDatabase(categoryList) {
  if (!pool || !dbReady) {
    categories = categoryList
    return
  }

  const existing = await pool.query('SELECT id FROM categories ORDER BY id ASC')
  const ids = existing.rows.map((row) => row.id)
  const nextIds = new Set(ids)

  for (const category of categoryList) {
    if (category.id && nextIds.has(category.id)) {
      await pool.query(
        `UPDATE categories SET name = $1, description = $2, image_url = $3, options = $4 WHERE id = $5`,
        [category.name, category.description, category.image_url || '', JSON.stringify(category.options || []), category.id],
      )
    } else {
      const inserted = await pool.query(
        `INSERT INTO categories (name, description, image_url, options) VALUES ($1, $2, $3, $4) RETURNING id`,
        [category.name, category.description, category.image_url || '', JSON.stringify(category.options || [])],
      )
      category.id = inserted.rows[0].id
    }
  }

  const categoryIds = categoryList.map((item) => item.id).filter(Boolean)
  if (categoryIds.length > 0) {
    await pool.query(`DELETE FROM categories WHERE id NOT IN (${categoryIds.map((_, index) => `$${index + 1}`).join(', ')})`, categoryIds)
  }

  categories = categoryList
}

async function syncOrdersToDatabase(orderList) {
  if (!pool || !dbReady) {
    orders = orderList
    return
  }

  const existing = await pool.query('SELECT id FROM orders ORDER BY id ASC')
  const ids = existing.rows.map((row) => row.id)
  const nextIds = new Set(ids)

  for (const order of orderList) {
    if (order.id && nextIds.has(order.id)) {
      await pool.query(
        `UPDATE orders SET customer = $1, item = $2, total = $3, phone = $4, status = $5 WHERE id = $6`,
        [order.customer, order.item, order.total, order.phone, order.status, order.id],
      )
    } else {
      const inserted = await pool.query(
        `INSERT INTO orders (customer, item, total, phone, status) VALUES ($1, $2, $3, $4, $5) RETURNING id`,
        [order.customer, order.item, order.total, order.phone, order.status],
      )
      order.id = inserted.rows[0].id
    }
  }

  const orderIds = orderList.map((item) => item.id).filter(Boolean)
  if (orderIds.length > 0) {
    await pool.query(`DELETE FROM orders WHERE id NOT IN (${orderIds.map((_, index) => `$${index + 1}`).join(', ')})`, orderIds)
  }

  orders = orderList
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', database: dbReady ? 'postgresql' : 'fallback' })
})

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {}
  const expectedEmail = adminCredentials.email
  const expectedPassword = adminCredentials.password

  if (email === expectedEmail && password === expectedPassword) {
    res.json({ ok: true })
    return
  }

  res.status(401).json({ ok: false, message: 'بيانات الدخول غير صحيحة' })
})

app.put('/api/auth/credentials', (req, res) => {
  const { email, password } = req.body || {}

  if (!email || !password) {
    res.status(400).json({ ok: false, message: 'يرجى إدخال البريد وكلمة المرور الجديدة' })
    return
  }

  const updated = saveAdminCredentials({
    email: String(email).trim(),
    password: String(password).trim(),
  })

  res.json({ ok: true, email: updated.email, message: 'تم تحديث بيانات الدخول بنجاح' })
})

app.get('/api/products', (_req, res) => {
  res.json(products)
})

app.post('/api/products', async (req, res) => {
  const newProduct = {
    id: Date.now(),
    name: req.body.name || 'منتج جديد',
    price: req.body.price || '0 د.ل',
    material: req.body.material || '',
    colors: req.body.colors || '',
    sizes: req.body.sizes || '',
    description: req.body.description || '',
    image_url: req.body.image_url || '',
  }

  products = [newProduct, ...products]
  await syncProductsToDatabase(products)
  res.status(201).json(newProduct)
})

app.post('/api/products/upload', async (req, res) => {
  try {
    const { imageBase64, name } = req.body || {}
    if (!imageBase64) {
      return res.status(400).json({ message: 'لا توجد صورة' })
    }

    const matches = imageBase64.match(/^data:(image\/\w+);base64,(.+)$/)
    if (!matches) {
      return res.status(400).json({ message: 'تنسيق الصورة غير مدعوم' })
    }

    const ext = matches[1].split('/')[1] || 'png'
    const buffer = Buffer.from(matches[2], 'base64')
    const fileName = `${Date.now()}-${(name || 'image').replace(/[^a-zA-Z0-9_-]/g, '-')}.${ext}`
    const filePath = path.join(uploadDir, fileName)
    fs.writeFileSync(filePath, buffer)

    res.json({ url: `/uploads/${fileName}` })
  } catch (error) {
    res.status(500).json({ message: 'فشل رفع الصورة' })
  }
})

app.put('/api/products/:id', async (req, res) => {
  const id = Number(req.params.id)
  const index = products.findIndex((item) => item.id === id)

  if (index === -1) {
    res.status(404).json({ message: 'المنتج غير موجود' })
    return
  }

  products[index] = {
    ...products[index],
    ...req.body,
    id,
  }

  await syncProductsToDatabase(products)
  res.json(products[index])
})

app.delete('/api/products/:id', async (req, res) => {
  const id = Number(req.params.id)
  products = products.filter((item) => item.id !== id)
  await syncProductsToDatabase(products)
  res.json({ ok: true })
})

app.get('/api/categories', (_req, res) => {
  res.json(categories)
})

app.post('/api/categories', async (req, res) => {
  const newCategory = {
    id: Date.now(),
    name: req.body.name || 'قسم جديد',
    description: req.body.description || '',
    image_url: req.body.image_url || '',
    options: Array.isArray(req.body.options) ? req.body.options : [],
  }

  categories = [newCategory, ...categories]
  await syncCategoriesToDatabase(categories)
  res.status(201).json(newCategory)
})

app.put('/api/categories/:id', async (req, res) => {
  const id = Number(req.params.id)
  const index = categories.findIndex((item) => item.id === id)

  if (index === -1) {
    res.status(404).json({ message: 'القسم غير موجود' })
    return
  }

  categories[index] = {
    ...categories[index],
    ...req.body,
    image_url: req.body.image_url || categories[index].image_url || '',
    options: Array.isArray(req.body.options) ? req.body.options : categories[index].options || [],
    id,
  }

  await syncCategoriesToDatabase(categories)
  res.json(categories[index])
})

app.delete('/api/categories/:id', async (req, res) => {
  const id = Number(req.params.id)
  categories = categories.filter((item) => item.id !== id)
  await syncCategoriesToDatabase(categories)
  res.json({ ok: true })
})

app.get('/api/orders', (_req, res) => {
  res.json(orders)
})

app.post('/api/orders', async (req, res) => {
  const newOrder = {
    id: Date.now(),
    customer: req.body.customer || 'عميل',
    item: req.body.item || 'طلب جديد',
    total: req.body.total || 'قيد التحديد',
    phone: req.body.phone || '',
    status: req.body.status || 'جديد',
    notes: req.body.notes || '',
  }

  orders = [newOrder, ...orders]
  await syncOrdersToDatabase(orders)
  res.status(201).json(newOrder)
})

app.get('/api/contact-settings', (_req, res) => {
  res.json(contactSettings)
})

app.get('/api/customization-options', (_req, res) => {
  res.json(customizationOptions)
})

app.put('/api/customization-options', async (req, res) => {
  customizationOptions = {
    sizes: req.body.sizes || customizationOptions.sizes || [],
    colors: req.body.colors || customizationOptions.colors || [],
    fabrics: req.body.fabrics || customizationOptions.fabrics || [],
  }

  if (pool && dbReady) {
    await pool.query(`INSERT INTO customization_options (key, value) VALUES ('sizes', $1) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`, [JSON.stringify(customizationOptions.sizes)])
    await pool.query(`INSERT INTO customization_options (key, value) VALUES ('colors', $1) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`, [JSON.stringify(customizationOptions.colors)])
    await pool.query(`INSERT INTO customization_options (key, value) VALUES ('fabrics', $1) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`, [JSON.stringify(customizationOptions.fabrics)])
  }

  res.json(customizationOptions)
})

app.put('/api/contact-settings', async (req, res) => {
  const nextSettings = { ...contactSettings, ...req.body }
  contactSettings = nextSettings

  if (pool && dbReady) {
    for (const [key, value] of Object.entries(nextSettings)) {
      await pool.query(`INSERT INTO site_settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`, [key, value])
    }
  }

  res.json(contactSettings)
})

app.put('/api/orders/:id', async (req, res) => {
  const id = Number(req.params.id)
  const index = orders.findIndex((item) => item.id === id)

  if (index === -1) {
    res.status(404).json({ message: 'الطلب غير موجود' })
    return
  }

  orders[index] = {
    ...orders[index],
    ...req.body,
    id,
  }

  await syncOrdersToDatabase(orders)
  res.json(orders[index])
})

if (fs.existsSync(staticDir)) {
  app.get('*', (req, res) => {
    res.sendFile(path.join(staticDir, 'index.html'))
  })
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${port}`)
  if (!fs.existsSync(staticDir)) {
    console.warn('Warning: dist directory not found. Frontend static files will not be served.')
  }
  initializeDatabase()
})
