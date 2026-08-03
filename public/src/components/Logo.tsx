import logoImage from '../imports/____.JPG'

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-16 w-16 place-items-center overflow-hidden rounded-3xl bg-white shadow-xl shadow-[#4A2E1F]/10 ring-1 ring-noon-brown/10">
        <img src={logoImage} alt="شعار نون Made in Sirt" className="h-12 w-12 object-contain object-center" />
      </div>
      {!compact && (
        <div className="leading-tight">
          <p className="font-display text-2xl font-bold tracking-tight">نون</p>
          <p className="text-xs uppercase tracking-[.28em] text-noon-sand">Made in Sirt</p>
        </div>
      )}
    </div>
  )
}
