// Edite aqui: dados da loja, links e imagens. Nada além do que a loja informou.
export const store = {
  name: 'Sonho Vivo Modas',
  tagline: 'Seu estilo, sua essência.',
  address: 'Rua Luiz Morelli, 20 (sala 01) - Dom Joaquim, Brusque - SC, 88359-300',
  instagramUser: '@sonhovivomodas',
  instagram: 'https://www.instagram.com/sonhovivomodas/',
  // Número exibido na bio do Instagram da loja. Deixe '' para ocultar o botão.
  whatsapp: '5547984360819',
  // Preencha quando houver telefone fixo, ex.: '(47) 0000-0000'. Vazio = oculto.
  phone: '',
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=Sonho+Vivo+Modas+Rua+Luiz+Morelli+20+Dom+Joaquim+Brusque+SC',
  mapsEmbed:
    'https://www.google.com/maps?q=Sonho+Vivo+Modas+Rua+Luiz+Morelli+20+Dom+Joaquim+Brusque+SC&output=embed',
}

export const nav = [
  { label: 'Início', href: '#inicio' },
  { label: 'Coleção', href: '#colecao' },
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

// Para trocar fotos: coloque os arquivos em public/images e altere os caminhos.
export const img = {
  a: '/images/look-1.webp', // hero
  logo: '/logo.png',
}

// Cada foto aparece uma única vez no site.
export const categories = [
  { title: 'Moda feminina', src: '/images/look-4.webp', pos: '50% 30%', cls: 'md:row-span-2 aspect-[3/4] md:aspect-auto' },
  { title: 'Looks casuais', src: '/images/look-5.webp', pos: '50% 35%', cls: 'aspect-[4/5]' },
  { title: 'Looks elegantes', src: '/images/look-2.webp', pos: '50% 40%', cls: 'aspect-[4/5]' },
  { title: 'Novidades', src: '/images/look-6.webp', pos: '50% 30%', cls: 'aspect-[4/5]' },
  { title: 'Peças selecionadas', src: '/images/look-3.webp', pos: '50% 40%', cls: 'aspect-[4/5]' },
]

export const features = [
  { icon: 'Tag', title: 'Seleção especial de marcas', text: 'Curadoria de marcas reconhecidas, reunidas em um só lugar.' },
  { icon: 'Shirt', title: 'Peças que valorizam seu estilo', text: 'Cada look pensado para destacar sua personalidade.' },
  { icon: 'Gem', title: 'Qualidade e elegância', text: 'Atenção ao tecido, ao caimento e a cada detalhe.' },
  { icon: 'HeartHandshake', title: 'Atendimento próximo', text: 'Um atendimento personalizado, feito com cuidado.' },
]

// Galeria do Instagram: vazia até haver fotos novas e inéditas.
// Exemplo: { src: '/images/feed-1.webp', pos: '50% 30%' }
export const feed = []
