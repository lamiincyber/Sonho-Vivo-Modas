import Reveal from './Reveal'
import { categories } from '../data'

export default function Collection() {
  return (
    <section id="colecao" className="bg-creme py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <h2 className="font-serif text-4xl leading-tight sm:text-6xl">Uma seleção feita para você.</h2>
          <p className="mt-5 text-lg font-light text-cafe/75">Descubra peças que traduzem estilo, autenticidade e sofisticação.</p>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 md:grid-rows-2 lg:gap-7">
          {categories.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.1} className={c.cls.includes('row-span-2') ? 'md:row-span-2' : ''}>
              <a href="#contato" className={`zoom group relative block h-full w-full overflow-hidden bg-bege ${c.cls}`} aria-label={c.title}>
                <img src={c.src} alt={`Categoria ${c.title}`} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: c.pos }} />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/70 via-transparent to-transparent" />
                <span className="absolute bottom-6 left-6 font-serif text-3xl text-creme">{c.title}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
