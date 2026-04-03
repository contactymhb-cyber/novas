import { motion } from 'motion/react'

const messages = [
  { text: 'Livraison offerte dès ', highlight: '150€' },
  { text: '', highlight: '★', suffix: ' Collection SS26 disponible' },
  { text: 'Retours gratuits sous ', highlight: '30 jours' },
  { text: 'Éditions limitées — ', highlight: 'Sans réassort' },
]

function MessageSet() {
  return (
    <>
      {messages.map((msg, i) => (
        <span
          key={i}
          className="font-space text-[1.3vh] tracking-[.22em] text-muted uppercase px-[3.5vw] shrink-0"
        >
          {msg.text}
          <b className="text-gold font-normal">{msg.highlight}</b>
          {msg.suffix || ''}
        </span>
      ))}
    </>
  )
}

export default function AnnounceBar() {
  return (
    <div className="bg-noir-card border-b border-border overflow-hidden whitespace-nowrap py-[1.4vh] min-h-8">
      <div className="inline-flex animate-marquee w-max">
        <div className="inline-flex shrink-0">
          <MessageSet />
        </div>
        <div className="inline-flex shrink-0">
          <MessageSet />
        </div>
      </div>
    </div>
  )
}
