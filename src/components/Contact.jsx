import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react'
import Reveal from './Reveal'
import { store } from '../data'

export default function Contact() {
  return (
    <section id="contato" className="bg-bege py-24 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <h2 className="font-serif text-4xl leading-tight sm:text-6xl">Venha nos conhecer.</h2>
          <div className="mt-10 space-y-6 text-lg">
            <p className="font-serif text-3xl">{store.name}</p>
            <p className="flex gap-3 font-light"><MapPin className="mt-1 shrink-0 text-ouro" size={20} strokeWidth={1.5} />{store.address}</p>
            <p className="flex gap-3 font-light"><Instagram className="mt-0.5 shrink-0 text-ouro" size={20} strokeWidth={1.5} />{store.instagramUser}</p>
            {store.phone && <p className="flex gap-3 font-light"><Phone className="mt-0.5 shrink-0 text-ouro" size={20} strokeWidth={1.5} />{store.phone}</p>}
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a href={store.mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><MapPin size={18} strokeWidth={1.5} /> Abrir no Google Maps</a>
            <a href={store.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark"><Instagram size={18} strokeWidth={1.5} /> Acessar o Instagram</a>
            {store.whatsapp && (
              <a href={`https://wa.me/${store.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark"><MessageCircle size={18} strokeWidth={1.5} /> WhatsApp</a>
            )}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <iframe
            title="Localização da Sonho Vivo Modas no Google Maps"
            src={store.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[380px] w-full border-0 grayscale-[35%] sepia-[15%] lg:h-full lg:min-h-[460px]"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  )
}
