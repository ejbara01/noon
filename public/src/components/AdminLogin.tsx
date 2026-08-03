import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginAdmin } from '../lib/api'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setError('يرجى إدخال البريد والكلمة السرية')
      return
    }

    try {
      setLoading(true)
      const result = await loginAdmin(email, password)
      if (!result.ok) {
        setError(result.message || 'فشل تسجيل الدخول')
        return
      }

      localStorage.setItem('isAdminLoggedIn', 'true')
      navigate('/admin')
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : 'تعذر الاتصال بالخادم. تأكد من تشغيل السيرفر أو تحقق من بيانات الدخول.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section dir="rtl" className="min-h-screen bg-[#1B1B1B] px-5 py-24 text-white lg:px-8">
      <div className="mx-auto max-w-lg rounded-[2.5rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-[#000000]/20 backdrop-blur-sm">
        <h1 className="text-4xl font-bold">تسجيل دخول لوحة التحكم</h1>
        <p className="mt-3 text-noon-sand">أدخل بياناتك لتواصل إلى لوحة إدارة الموقع وربطها بقاعدة البيانات لاحقًا.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block text-sm text-white/80">
            البريد الإلكتروني
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              className="mt-2 w-full rounded-3xl border border-white/10 bg-white/10 px-4 py-4 text-white outline-none transition focus:border-noon-sand"
              placeholder="admin@noon.ly"
            />
          </label>

          <label className="block text-sm text-white/80">
            كلمة المرور
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              className="mt-2 w-full rounded-3xl border border-white/10 bg-white/10 px-4 py-4 text-white outline-none transition focus:border-noon-sand"
              placeholder="••••••••"
            />
          </label>

          {error ? <p className="text-sm text-red-400">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-noon-sand px-6 py-4 text-center font-bold text-noon-ink transition hover:bg-[#e6c78a] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'جارٍ تسجيل الدخول…' : 'تسجيل دخول'}
          </button>
        </form>
      </div>
    </section>
  )
}
