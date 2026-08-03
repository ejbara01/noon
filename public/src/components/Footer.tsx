import { useEffect, useState } from 'react'
import Logo from './Logo'
import { fetchContactSettings } from '../lib/api'

const defaultContactSettings = {
  whatsapp: 'https://wa.me/218946277998',
  facebook: 'https://www.facebook.com/share/1HTbM5ZUYU/?mibextid=wwXIfr',
  tiktok: 'https://www.tiktok.com',
  phone: '0946277998',
}

export default function Footer() {
  const [contactSettings, setContactSettings] = useState(defaultContactSettings)

  useEffect(() => {
    async function loadContactSettings() {
      try {
        const data = await fetchContactSettings()
        setContactSettings({ ...defaultContactSettings, ...data })
      } catch {
        setContactSettings(defaultContactSettings)
      }
    }

    loadContactSettings()
  }, [])

  const channels = [
    {
      label: 'واتساب',
      href: contactSettings.whatsapp,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 2.1.68 4.04 1.82 5.61L2 22l4.47-1.17A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Zm0 18a8 8 0 0 1-4.04-1.08l-.29-.17-2.65.69.71-2.58-.18-.28A8 8 0 1 1 12 20Zm4.5-6.04c-.25-.13-1.46-.72-1.69-.8-.23-.08-.4-.13-.56.13-.17.25-.65.8-.8.96-.15.16-.3.18-.55.06-.25-.13-1.05-.39-2-1.25-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.14.16-.25.25-.41.08-.16.04-.3-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.49-.4-.42-.56-.43-.14-.01-.31-.01-.47-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.57 4.1 3.6.57.25 1.02.4 1.37.51.57.18 1.09.16 1.5.1.46-.07 1.46-.6 1.67-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28Z"/>
        </svg>
      ),
    },
    {
      label: 'فيسبوك',
      href: contactSettings.facebook,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M13.5 22v-8.5h2.8l.4-3.2h-3.2V4.6c0-.9.3-1.6 1.6-1.6h1.7V.1C16.3.1 15.2 0 14 0c-2.7 0-4.5 1.6-4.5 4.6v2.6H6.7v3.2h2.8V22h3.9Z"/>
        </svg>
      ),
    },
    {
      label: 'تيك توك',
      href: contactSettings.tiktok,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M14.5 2h2.2c.2 2.4 1.5 3.8 4.2 4.1v2.5c-1.2.1-2.3-.2-3.3-.8v6.2a5.4 5.4 0 1 1-4.9-5.4v2.5a2.9 2.9 0 1 0 2.2 2.8V2Z"/>
        </svg>
      ),
    },
    {
      label: 'هاتف',
      href: `tel:${contactSettings.phone}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M6.6 2.8c-.9 0-1.6.7-1.6 1.6 0 4.5 1.7 8.8 4.9 12 3.2 3.2 7.5 4.9 12 4.9.9 0 1.6-.7 1.6-1.6v-3.3c0-.8-.6-1.4-1.4-1.4l-3.2.1c-.3 0-.6.1-.8.3l-1.4 1.7c-2-.7-3.9-2-5.2-3.4L8.7 10c.4-.4.5-.8.5-1.3l.1-3.2c0-.8-.6-1.4-1.4-1.4H6.6Z"/>
        </svg>
      ),
    },
  ]

  return (
    <footer className="bg-[#1B1B1B] px-5 py-12 text-white lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <Logo />
          <div className="flex flex-wrap gap-5 text-sm text-white/70">
            <a href="#home" className="transition hover:text-white">الرئيسية</a>
            <a href="#products" className="transition hover:text-white">المنتجات</a>
            <a href="#contact" className="transition hover:text-white">تواصل معنا</a>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              {channel.icon}
              <span>{channel.label}</span>
            </a>
          ))}
        </div>

        <p className="text-sm text-white/50">© 2026 نون — Made in Sirt</p>
      </div>
    </footer>
  )
}
