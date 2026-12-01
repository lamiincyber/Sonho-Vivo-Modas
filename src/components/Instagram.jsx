import { Instagram as Ig } from 'lucide-react'
import Reveal from './Reveal'
import { feed, img, store } from '../data'

export default function Instagram() {
  return (
    <section id="instagram" className="bg-creme py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="flex flex-col items-center text-center">
          <img src={img.logo} alt="" width="150" height="150" loading="lazy" className="h-28 w-28 rounded-full ring-2 ring-ouro ring-offset-4 ring-offset-creme" />
          <h2 className="mt-10 font-serif text-4xl leading-tight sm:text-6xl">Nos acompanhe de perto.</h2>
          <p className="mt-5 max-w-md text-lg font-light text-cafe/75">Fique por dentro das novidades, inspirações e peças disponíveis.</p>
          <a href={store.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-9">
            <Ig size={18} strokeWidth={1.5} /> Seguir {store.instagramUser}
          </a>
        </Reveal>
        {feed.length > 0 && (
          <div className="mt-14 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4">
            {feed.map((f, i) => (
              <a key={i} href={store.instagram} target="_blank" rel="noopener noreferrer" aria-label="Ver no Instagram da loja" className="zoom relative block aspect-square overflow-hidden bg-bege">
                <img src={f.src} alt="Publicação do Instagram da Sonho Vivo Modas" loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: f.pos }} />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
