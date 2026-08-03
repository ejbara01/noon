import brandScene from '../imports/____.JPG'

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#F7F2EA] pt-28">
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_20%_20%,rgba(184,138,90,.20),transparent_28%),linear-gradient(135deg,transparent_0_55%,rgba(255,255,255,.75)_55%)]" />
      <img src={brandScene} alt="رسوم الصحراء الليبية والنخيل والجمل لهوية نون" className="pointer-events-none absolute bottom-0 left-0 h-80 w-full object-cover object-bottom opacity-25 mix-blend-multiply" />
      <DesertLines />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1fr_1.05fr] lg:px-8">
        <div className="order-2 animate-fade-up text-center lg:order-1 lg:text-right">
          <p className="mb-5 inline-flex rounded-full border border-noon-sand/30 bg-white/60 px-5 py-2 text-sm font-bold text-noon-brown shadow-sm">تصميم • خياطة • تطريز • طباعة</p>
          <h1 className="font-display text-5xl font-bold leading-tight text-noon-ink md:text-7xl">مرحبًا بكن في <span className="text-noon-sand">نون</span></h1>
          <p className="mx-auto mt-5 max-w-xl text-2xl font-bold text-noon-brown lg:mx-0">أزياء نسائية بهوية عربية</p>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-9 text-[#4A2E1F]/70 lg:mx-0">عبايات وفساتين وأطقم تخرج وملابس مخصصة تُصمّم وتُنفّذ في سرت بروح الصحراء الليبية وملمس الفخامة الهادئة.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a href="#products" className="group rounded-full bg-noon-brown px-8 py-4 font-bold text-white shadow-2xl shadow-[#4A2E1F]/20 transition hover:-translate-y-1 hover:bg-noon-sand">اختاري تصميمك الآن <span className="inline-block transition group-hover:-translate-x-1">←</span></a>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="relative mx-auto w-full max-w-md float-soft">
            <div className="absolute -inset-6 rounded-[3.5rem] bg-noon-sand/20 blur-3xl" />
            <img className="relative h-[300px] w-full rounded-[3.5rem] bg-white object-cover object-top shadow-2xl shadow-[#4A2E1F]/25 sm:h-[420px] md:h-[520px]" src={brandScene} alt="شعار نون مع رسومات الصحراء" />
          </div>
        </div>
      </div>
    </section>
  )
}

function DesertLines() {
  return <svg className="pointer-events-none absolute bottom-0 left-0 h-64 w-full text-noon-sand/35" viewBox="0 0 1200 260" fill="none"><path d="M0 205c175-84 335-76 498-28 190 56 389 69 702-46v129H0v-55Z" fill="currentColor"/><path d="M67 177c136-43 250-48 401-7M760 129c99-29 198-70 326-73" stroke="#4A2E1F" strokeOpacity=".18" strokeWidth="3"/><path d="M1030 80c19-50 45-50 62 0M1061 80V37" stroke="#4A2E1F" strokeOpacity=".22" strokeWidth="4" strokeLinecap="round"/></svg>
}
