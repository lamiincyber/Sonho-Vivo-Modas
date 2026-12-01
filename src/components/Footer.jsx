import { Instagram } from 'lucide-react'
import { Logo } from './Header'
import { nav, store } from '../data'

export default function Footer() {
  return (
    <footer className="bg-noir py-16 text-creme">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-3 lg:px-10">
        <div>
          <Logo />
          <p className="mt-4 font-serif text-2xl italic text-ouro">{store.tagline}</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-col gap-3 text-sm font-light">
          {nav.map((n) => <a key={n.href} href={n.href} className="w-fit transition-colors hover:text-ouro">{n.label}</a>)}
        </nav>
        <div className="space-y-4 text-sm font-light">
          <p>{store.address}</p>
          <a href={store.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-ouro">
            <Instagram size={18} strokeWidth={1.5} /> {store.instagramUser}
          </a>
        </div>
      </div>
      <p className="mx-auto mt-14 max-w-7xl border-t border-creme/15 px-6 pt-6 text-xs font-light text-creme/55 lg:px-10">
        © {new Date().getFullYear()} {store.name}. Todos os direitos reservados.
      </p>
    </footer>
  )
}
