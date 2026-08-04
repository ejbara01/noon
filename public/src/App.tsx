import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Sections from './components/Sections'
import Products from './components/Products'
import ProductStudio from './components/ProductStudio'
import AboutContact from './components/AboutContact'
import AdminDashboard from './components/AdminDashboard'
import AdminLogin from './components/AdminLogin'
import ProtectedRoute from './components/ProtectedRoute'
import Footer from './components/Footer'
import { fetchCategories } from './lib/api'

type Category = {
  id: number
  name: string
  description: string
}

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('العبايات')
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await fetchCategories()
        setCategories(data)
        if (data.length > 0 && !data.some((item) => item.name === selectedCategory)) {
          setSelectedCategory(data[0].name)
        }
      } catch {
        setCategories([])
      }
    }

    loadCategories()
  }, [])

  return (
    <main dir="rtl" className="min-h-screen overflow-x-hidden bg-white font-sans text-noon-ink min-w-0">
      <Header />
      <Hero />
      <Sections categories={categories} selectedSection={selectedCategory} onSelectSection={setSelectedCategory} />
      <Products />
      <ProductStudio categories={categories} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
      <AboutContact />
      <Footer />
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
