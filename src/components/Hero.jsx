import { motion } from 'framer-motion'
import { img } from '../data'

const rise = (d) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay: d, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-screen items-end overflow-hidden bg-noir text-creme lg:items-center">
      <div className="absolute inset-y-0 right-0 w-full lg:w-[52%]">
        <motion.img
          src={img.a}
          alt="Look de verão da Sonho Vivo Modas: regata marrom com calça wide leg jeans"
          className="h-full w-full object-cover object-[50%_25%]"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/55 to-noir/20 lg:bg-gradient-to-r lg:from-noir lg:via-noir/10 lg:to-transparent" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-40 lg:px-10 lg:py-0">
        <div className="max-w-2xl">
          <motion.h1 {...rise(0.2)} className="font-serif text-[2.9rem] font-medium leading-[1.02] sm:text-7xl lg:text-[5.4rem]">
            ESTILO QUE<br />EXPRESSA QUEM<br />VOCÊ É.
          </motion.h1>
          <motion.p {...rise(0.45)} className="mt-7 max-w-md text-base font-light leading-relaxed text-creme/85 sm:text-lg">
            Descubra uma seleção especial de peças que unem elegância, personalidade e qualidade.
          </motion.p>
          <motion.div {...rise(0.7)} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#colecao" className="btn btn-solid">Explore nossa coleção</a>
            <a href="#contato" className="btn btn-line">Conheça a loja</a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
