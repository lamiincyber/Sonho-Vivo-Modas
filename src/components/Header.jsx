import { useEffect, useState } from 'react'
import { Instagram, Menu, X } from 'lucide-react'
import { nav, store } from '../data'

export function Logo({ className = '' }) {
  return (
    <a href="#inicio" className={`flex items-center gap-3 font-serif tracking-[0.28em] text-lg sm:text-xl font-medium ${className}`} aria-label="Sonho Vivo Modas, início">
      <img src="/logo.png" alt="" width="44" height="44" className="h-10 w-10 sm:h-11 sm:w-11" />
      <span>SONHO VIVO MODAS</span>
    </a>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const solid = scrolled || open
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'bg-creme/95 backdrop-blur text-cafe shadow-[0_1px_0_rgba(43,29,22,.1)] py-3' : 'bg-transparent text-creme py-6'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <Logo />
        <nav className="hidden lg:flex items-center gap-10 text-sm" aria-label="Principal">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-ouro after:transition-all after:duration-500 hover:after:w-full">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-5">
          <a href={store.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da Sonho Vivo Modas" className="transition-colors hover:text-ouro">
            <Instagram size={20} strokeWidth={1.5} />
          </a>
          <a href="#contato" className={`btn ${solid ? 'btn-dark' : 'btn-solid'} !py-2.5`}>Conheça nossa loja</a>
        </div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
          {open ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
        </button>
      </div>
      <div className={`lg:hidden grid transition-all duration-500 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <nav className="flex flex-col gap-5 px-6 pt-8 pb-8 font-serif text-3xl" aria-label="Menu móvel">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
            ))}
            <div className="mt-2 flex items-center gap-5 font-sans text-base">
              <a href="#contato" onClick={() => setOpen(false)} className="btn btn-dark">Conheça nossa loja</a>
              <a href={store.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={24} strokeWidth={1.5} /></a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
