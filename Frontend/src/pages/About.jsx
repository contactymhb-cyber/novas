import { motion } from 'motion/react'

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-[60vh] max-md:h-[40vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1400&q=80"
          alt="About Nova X"
          className="w-full h-full object-cover brightness-[.3] saturate-50"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="font-space text-[1.3vh] tracking-[.28em] text-gold uppercase mb-[1.5vh] flex items-center justify-center gap-[1.2vw]">
              <span className="w-7 h-px bg-gold" />
              Notre Histoire
              <span className="w-7 h-px bg-gold" />
            </p>
            <h1 className="font-bebas text-[clamp(56px,10vw,100px)] tracking-[.06em] text-cream leading-[.92]">
              NOVA <span className="text-transparent [-webkit-text-stroke:2px_#ede9e1]">X</span>
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-200 mx-auto px-[3.4vw] py-[7vh] max-lg:px-[2.6vh] max-md:px-[1.9vh] max-md:py-[5vh]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-space text-[1.3vh] tracking-[.26em] text-gold uppercase mb-[2.5vh] flex items-center gap-[1.2vw]">
            <span className="w-6 h-px bg-gold" />
            Fondée en 2024
          </p>

          <h2 className="font-cormorant text-[clamp(28px,4vw,42px)] font-light text-cream leading-[1.3] mb-[3vh]">
            L'élégance naît de la <em className="italic text-gold">simplicité</em>,
            la qualité de l'<em className="italic text-gold">exigence</em>.
          </h2>

          <div className="space-y-[2.5vh]">
            <p className="text-[1.6vh] font-light text-muted leading-[2.2] tracking-[.06em]">
              Nova X est née d'une conviction simple : la mode contemporaine peut être à la fois
              minimaliste et audacieuse, accessible et sans compromis sur la qualité. Chaque pièce
              est pensée comme une œuvre d'art portable — des coupes précises, des matières nobles,
              un souci du détail obsessionnel.
            </p>

            <p className="text-[1.6vh] font-light text-muted leading-[2.2] tracking-[.06em]">
              Nos collections sont produites en éditions limitées, sans réassort. Cette approche
              nous permet de garantir une exclusivité véritable et de réduire notre impact
              environnemental. Chaque vêtement est confectionné en Europe, dans des ateliers
              sélectionnés pour leur savoir-faire et leurs engagements éthiques.
            </p>

            <p className="text-[1.6vh] font-light text-muted leading-[2.2] tracking-[.06em]">
              La marque s'adresse à ceux qui cherchent l'essentiel — pas le superflu. Ceux qui
              comprennent qu'un vestiaire bien construit vaut mieux qu'une garde-robe débordante.
              Nova X, c'est l'intersection parfaite entre le streetwear et le luxe discret.
            </p>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-[8vh] grid grid-cols-3 gap-[2vw] max-md:grid-cols-1 max-md:gap-[4vh]"
        >
          {[
            { title: 'Qualité', desc: 'Matières premières sélectionnées. Confection européenne. Contrôle qualité rigoureux.' },
            { title: 'Exclusivité', desc: 'Éditions limitées sans réassort. Chaque pièce est numérotée et unique.' },
            { title: 'Éthique', desc: 'Production responsable. Ateliers certifiés. Packaging recyclable et minimal.' },
          ].map((value, i) => (
            <div key={i} className="text-center">
              <span className="font-bebas text-[5.4vh] text-gold block mb-[0.8vh]">0{i + 1}</span>
              <h3 className="font-bebas text-[2.8vh] tracking-[.08em] text-cream uppercase mb-[1vh]">{value.title}</h3>
              <p className="text-[1.4vh] font-light text-muted leading-loose tracking-[.06em]">{value.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Full width image */}
      <div className="h-[40vh] max-md:h-[30vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1400&q=80"
          alt="Nova X atelier"
          className="w-full h-full object-cover brightness-[.4] saturate-50"
        />
      </div>
    </div>
  )
}
