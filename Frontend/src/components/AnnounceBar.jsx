import { motion } from 'motion/react'

const messages = [
  { text: 'Livraison offerte dès ', highlight: '150€' },
  { text: '', highlight: '★', suffix: ' Collection SS26 disponible' },
  { text: 'Retours gratuits sous ', highlight: '30 jours' },
  { text: 'Éditions limitées — ', highlight: 'Sans réassort' },
]

export default function AnnounceBar() {
  const doubled = [...messages, ...messages]

  return (
    <div className="bg-noir-card border-b border-border overflow-hidden whitespace-nowrap py-[11px]">
      <div className="inline-flex animate-marquee">
        {doubled.map((msg, i) => (
          <span
            key={i}
            className="font-space text-[9px] tracking-[.22em] text-muted uppercase px-[52px]"
          >
            {msg.text}
            <b className="text-gold font-normal">{msg.highlight}</b>
            {msg.suffix || ''}
          </span>
        ))}
      </div>
    </div>
  )
}
