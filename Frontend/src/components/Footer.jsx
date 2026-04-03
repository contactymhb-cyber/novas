import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <>
      <footer className="border-t border-border px-[3.4vw] pt-[7vh] pb-[5vh] grid grid-cols-[2.5fr_1fr_1fr_1fr] gap-[3vw] max-lg:grid-cols-2 max-lg:px-[3vw] max-md:grid-cols-1 max-md:gap-[3vh] max-md:px-[1.9vh] max-md:pt-[4vh] max-md:pb-[3vh]">
        {/* Brand */}
        <div>
          <span className="font-bebas text-[3.2vh] tracking-[.12em] text-cream/60 block mb-[1.5vh]">NOVA X</span>
          <p className="text-[1.4vh] font-light text-muted-dark leading-[1.9] tracking-[.06em] max-w-55 mb-[2vh]">
            Marque de mode contemporaine. Confection européenne, éditions limitées, sans compromis.
          </p>
          <div className="flex gap-[1.4vh]">
            {['IG', 'TW', 'TK', 'PI'].map((s) => (
              <a
                key={s}
                href="#"
                className="text-[1.4vh] font-medium text-muted-dark tracking-[.12em] uppercase transition-colors hover:text-gold"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Columns */}
        <div>
          <h5 className="font-space text-[1.2vh] tracking-[.22em] text-gold uppercase mb-[1.5vh]">Navigation</h5>
          <ul className="list-none">
            {[
              { label: 'Nouveautés', to: '/shop' },
              { label: 'Collections', to: '/shop' },
              { label: 'Best Sellers', to: '/shop' },
              { label: 'Lookbook', to: '/lookbook' },
            ].map((link) => (
              <li key={link.label} className="mb-[1.1vh]">
                <Link to={link.to} className="text-[1.4vh] font-light text-muted-dark tracking-[.06em] transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="font-space text-[1.2vh] tracking-[.22em] text-gold uppercase mb-[1.5vh]">Aide</h5>
          <ul className="list-none">
            {['Guide des tailles', 'Livraison', 'Retours', 'FAQ'].map((label) => (
              <li key={label} className="mb-[1.1vh]">
                <a href="#" className="text-[1.4vh] font-light text-muted-dark tracking-[.06em] transition-colors hover:text-cream">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="font-space text-[1.2vh] tracking-[.22em] text-gold uppercase mb-[1.5vh]">Contact</h5>
          <ul className="list-none">
            {['Email', 'Instagram DM', 'WhatsApp', 'Showroom Paris'].map((label) => (
              <li key={label} className="mb-[1.1vh]">
                <a href="#" className="text-[1.4vh] font-light text-muted-dark tracking-[.06em] transition-colors hover:text-cream">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      {/* Bottom bar */}
      <div className="border-t border-border px-[3.4vw] py-[2vh] flex justify-between items-center font-space text-[1.1vh] tracking-[.14em] text-muted-darker uppercase max-md:flex-col max-md:gap-[0.8vh] max-md:px-[1.9vh] max-md:text-center">
        <span>© 2026 Nova X — Tous droits réservés</span>
        <div className="flex gap-[1.9vh] max-md:flex-wrap max-md:justify-center max-md:gap-[1.1vh]">
          {['Mentions légales', 'CGV', 'Confidentialité'].map((label) => (
            <a key={label} href="#" className="text-[1.1vh] text-muted-darker tracking-[.14em] uppercase transition-colors hover:text-gold">
              {label}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
