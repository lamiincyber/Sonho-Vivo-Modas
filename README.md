# Sonho Vivo Modas - Landing page

React + Vite + Tailwind CSS + Lucide React + Framer Motion.

## Como rodar
Requer Node.js 18 ou superior.

    npm install
    npm run dev        # abre em http://localhost:5173
    npm run build      # gera a pasta dist/ para publicar
    npm run preview    # testa o build

## Onde editar
- `src/data.js`: endereço, links, WhatsApp, telefone, categorias, imagens.
- `public/images/`: fotos (cada uma usada uma única vez). `public/logo.png` é a logo; se tiver versão em maior resolução, substitua mantendo o nome.
- `index.html`: título, descrição e dados estruturados de SEO. Ao publicar, troque `canonical` e `og:image` pelo domínio real.

## Observações
- Não há preços, marcas, telefone fixo ou horário inventados. Preencha `phone` em `src/data.js` quando houver.
- O número de WhatsApp vem do link na bio do Instagram da loja; confirme com os proprietários.
