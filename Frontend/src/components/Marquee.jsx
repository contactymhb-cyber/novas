export default function Marquee() {
  const words = [
    { text: 'Nova X', gold: true },
    { text: 'Streetwear' },
    { text: 'Premium' },
    { text: 'Édition Limitée', gold: true },
    { text: 'Handcrafted' },
    { text: 'Nova X', gold: true },
    { text: 'Streetwear' },
    { text: 'Premium' },
    { text: 'Édition Limitée', gold: true },
    { text: 'Handcrafted' },
  ]

  return (
    <div className="border-t border-border border-b py-[18px] overflow-hidden whitespace-nowrap mt-px bg-noir-light">
      <div className="inline-flex animate-marquee-fast">
        {words.map((word, i) => (
          <span
            key={i}
            className={`font-bebas text-[clamp(28px,4.5vw,52px)] tracking-widest uppercase px-[3.3vh] max-md:text-[clamp(22px,7vw,34px)] max-md:px-[22px] ${
              word.gold
                ? 'text-gold'
                : 'text-transparent [-webkit-text-stroke:1px_#333]'
            }`}
          >
            {word.text}
          </span>
        ))}
      </div>
    </div>
  )
}
