import Reveal from './Reveal'
import { img } from '../data'

export default function About() {
  return (
    <section id="sobre" className="bg-bege py-24 lg:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:px-10">
        <Reveal className="lg:col-span-5">
          <div className="relative flex aspect-[4/5] items-center justify-center bg-noir">
            <img src={img.logo} alt="Logo da Sonho Vivo Modas" width="150" height="150" className="w-32 sm:w-40" />
            <div className="pointer-events-none absolute inset-4 border border-ouro/60" />
          </div>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <h2 className="font-serif text-4xl leading-tight sm:text-6xl">Mais do que vestir, expressar sua essência.</h2>
          <p className="mt-8 max-w-xl font-serif text-xl leading-relaxed text-cafe/85 sm:text-2xl">
            A Sonho Vivo Modas acredita que cada peça faz parte de uma forma única de expressar personalidade e estilo. Nossa proposta é oferecer uma seleção especial de roupas, valorizando qualidade, elegância e autenticidade em cada detalhe.
          </p>
          <a href="#contato" className="btn btn-dark mt-10">Visite a loja</a>
        </Reveal>
      </div>
    </section>
  )
}
