import * as Icons from 'lucide-react'
import Reveal from './Reveal'
import { features } from '../data'

export default function Features() {
  return (
    <section className="bg-cafe py-20 text-creme lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:px-10">
        {features.map((f, i) => {
          const Icon = Icons[f.icon]
          return (
            <Reveal key={f.title} delay={i * 0.08}>
              <Icon size={30} strokeWidth={1.1} className="text-ouro" />
              <h3 className="mt-6 font-serif text-2xl">{f.title}</h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-creme/70">{f.text}</p>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
