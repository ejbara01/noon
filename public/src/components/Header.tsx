import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { fetchContactSettings } from '../lib/api'

const links = [
  { label: 'الرئيسية', href: '/' },
  { label: 'العبايات', href: '/#العبايات' },
  { label: 'الفساتين', href: '/#الفساتين' },
  { label: 'البيجامات', href: '/#البيجامات' },
  { label: 'البدل', href: '/#البدل' },
  { label: 'تواصل معنا', href: '/#contact' },
]

export default function Header() {
  const [contactSettings, setContactSettings] = useState({ whatsapp: 'https://wa.me/218946277998' })

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await fetchContactSettings()
        setContactSettings({ whatsapp: data.whatsapp || 'https://wa.me/218946277998' })
      } catch {
        setContactSettings({ whatsapp: 'https://wa.me/218946277998' })
      }
    }

    loadSettings()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#4A2E1F]/10 bg-white/78 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Logo />
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            link.href.startsWith('/') ? (
              <Link key={link.label} to={link.href} className="text-sm font-bold text-noon-brown/75 transition hover:text-noon-sand">
                {link.label}
              </Link>
            ) : (
              <a key={link.label} href={link.href} className="text-sm font-bold text-noon-brown/75 transition hover:text-noon-sand">
                {link.label}
              </a>
            )
          ))}
        </div>
        <a href={contactSettings.whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#25D366]/20 transition hover:-translate-y-0.5 hover:shadow-xl">واتساب</a>
      </nav>
    </header>
  )
}
