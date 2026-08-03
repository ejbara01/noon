import { useEffect, useState } from 'react'
import logoScene from '../imports/____.JPG'
import { fetchContactSettings } from '../lib/api'

const defaultContactSettings = {
  whatsapp: 'https://wa.me/218946277998',
  facebook: 'https://www.facebook.com/share/1HTbM5ZUYU/?mibextid=wwXIfr',
  tiktok: 'https://www.tiktok.com',
  phone: '0946277998',
}

export default function AboutContact() {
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

  return (
    <section id="contact" className="bg-noon-cream px-5 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[2.5rem] bg-white">
          <img
            src={logoScene}
            alt="شعار نون مع رسومات الصحراء وMade in Sirt"
            className="h-full min-h-[520px] w-full object-cover object-center"
          />
        </div>

        <div className="rounded-[2.5rem] bg-white p-8 shadow-xl shadow-[#4A2E1F]/6">
          <p className="text-noon-sand">من نحن • Made in Sirt</p>
          <h2 className="mt-3 font-display text-5xl font-bold">قصة علامة نون</h2>
          <p className="mt-5 leading-9 text-noon-brown/75">
            نون ورشة تصميم نسائية من سرت، تجمع بين هدوء الصحراء الليبية ودقة الخياطة الحديثة.
            رؤيتنا أن تكون كل قطعة شخصية، أنيقة، ومصنوعة بعناية.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <input
              className="rounded-2xl bg-noon-cream px-4 py-4 outline-noon-sand"
              placeholder="الاسم"
            />
            <input
              className="rounded-2xl bg-noon-cream px-4 py-4 outline-noon-sand"
              placeholder="رقم الهاتف"
            />
            <textarea
              className="min-h-28 rounded-2xl bg-noon-cream px-4 py-4 outline-noon-sand sm:col-span-2"
              placeholder="رسالتك"
            />
            <button className="rounded-full bg-noon-brown px-7 py-4 font-bold text-white sm:col-span-2">
              إرسال رسالة
            </button>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <a
              href={contactSettings.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-[2rem] bg-white px-5 py-4 text-noon-brown shadow-sm transition hover:shadow-lg"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#25D366]/10 text-[#25D366] transition group-hover:bg-[#25D366]/15">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M17.472 14.382a7.952 7.952 0 0 1-4.65 1.34c-1.263 0-2.496-.33-3.581-.95L6 17.618l1.95-3.24A7.856 7.856 0 0 1 6 11.1c0-4.35 3.53-7.88 7.88-7.88 2.1 0 4.05.82 5.52 2.3a7.8 7.8 0 0 1 2.32 5.56c0 4.35-3.53 7.88-7.88 7.88-.92 0-1.82-.14-2.7-.42l-3.51.92.93-3.42a7.7 7.7 0 0 1-1.38-4.4c0-4.25 3.45-7.7 7.7-7.7s7.7 3.45 7.7 7.7-3.45 7.7-7.7 7.7Z" fill="currentColor" />
                  <path d="M16.2 13.33c-.24-.12-1.44-.72-1.66-.8-.22-.08-.38-.12-.54.12-.16.24-.62.8-.76.96-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.44-1.34-1.68-.14-.24-.02-.36.1-.48.1-.1.24-.24.36-.36.12-.12.16-.2.24-.34.08-.14.04-.26-.02-.36-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4-.14 0-.3-.02-.46-.02-.16 0-.42.06-.64.26-.22.2-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.14 3.64.58.25 1.03.4 1.38.52.58.2 1.1.16 1.52.1.46-.08 1.44-.58 1.64-1.14.2-.56.2-1.04.14-1.16-.06-.12-.24-.18-.48-.3Z" fill="currentColor" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-bold">واتساب</p>
                <p className="text-xs text-noon-brown/50">أرسل رسالة فورية</p>
              </div>
            </a>

            <a
              href={contactSettings.facebook}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-[2rem] bg-white px-5 py-4 text-noon-brown shadow-sm transition hover:shadow-lg"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#1877F2]/10 text-[#1877F2] transition group-hover:bg-[#1877F2]/15">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M13.5 3H16.5V.5H13.5C10.17.5 8 2.67 8 6V8H5.5V11.5H8V23H12.5V11.5H15.5L16 8H12.5V6.5C12.5 5.84 12.84 5.5 13.5 5.5H16V3H13.5Z" fill="currentColor" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-bold">فيسبوك</p>
                <p className="text-xs text-noon-brown/50">تابع صفحتنا</p>
              </div>
            </a>

            <a
              href={contactSettings.tiktok}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-[2rem] bg-white px-5 py-4 text-noon-brown shadow-sm transition hover:shadow-lg"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-black/10 text-black transition group-hover:bg-black/15">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M18.5 7.1c-.7-.3-1.4-.35-2.05-.2v3.45c.12.04.24.08.35.13 1.3.55 2.25 1.84 2.25 3.4 0 1.95-1.58 3.53-3.53 3.53-1.95 0-3.53-1.58-3.53-3.53 0-1.34.8-2.5 1.95-3.01V8.74c-.07-.01-.14-.02-.22-.02-3.08 0-5.6 2.5-5.6 5.6 0 3.08 2.5 5.6 5.6 5.6 3.08 0 5.6-2.5 5.6-5.6 0-2.34-1.45-4.35-3.5-5.18V7.1Z" fill="currentColor" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-bold">تيك توك</p>
                <p className="text-xs text-noon-brown/50">تابعنا بالفيديو</p>
              </div>
            </a>

            <div className="group flex items-center gap-4 rounded-[2rem] bg-white px-5 py-4 text-noon-brown shadow-sm transition hover:shadow-lg">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-noon-brown/10 text-noon-brown">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 4h16v16H4V4Zm2 2v12h12V6H6Zm2 2h2v2H8V8Zm0 4h2v4H8v-4Zm4-4h4v2h-4V8Zm0 4h4v4h-4v-4Z" fill="currentColor" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-bold">{contactSettings.phone}</p>
                <p className="text-xs text-noon-brown/50">رقم الهاتف</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

