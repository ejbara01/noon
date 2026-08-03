import SectionTitle from './SectionTitle'
import abayaImage from '../imports/______.PNG'
import pajamasImage from '../imports/_______.PNG'
import suitsImage from '../imports/___.PNG'
import logoScene from '../imports/____.JPG'
const items=[
  [abayaImage,'عباية سوداء مطرزة من نون','h-96'],
  [pajamasImage,'بيجامة بتطريز تراثي','h-80'],
  [suitsImage,'بدلة نسائية كلاسيكية','h-96'],
  [logoScene,'هوية نون Made in Sirt','h-72'],
]
export default function Gallery(){return <section id="gallery" className="bg-noon-cream px-5 py-24 lg:px-8"><SectionTitle eyebrow="معرض الأعمال" title="أعمال نون المنفذة" text="الصور المرفقة أصبحت جزءًا من المعرض والمنتجات، مع تأثير تكبير ناعم."/><div className="mx-auto columns-1 gap-5 md:columns-2 lg:columns-4 max-w-7xl">{items.map(([src,alt,h])=><div key={src as string} className="mb-5 overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-[#4A2E1F]/7"><img className={`w-full object-cover object-top transition duration-700 hover:scale-110 ${h}`} src={src as string} alt={alt as string}/></div>)}</div></section>}
