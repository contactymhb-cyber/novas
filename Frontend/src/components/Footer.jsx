import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <>
      <footer className="border-t border-border px-[52px] pt-[60px] pb-11 grid grid-cols-[2.5fr_1fr_1fr_1fr] gap-12 max-lg:grid-cols-2 max-lg:px-7 max-md:grid-cols-1 max-md:gap-[26px] max-md:px-4 max-md:pt-9 max-md:pb-7">
        {/* Brand */}
        <div>
          <span className="font-bebas text-[28px] tracking-[.12em] text-cream/60 block mb-4">NOVA X</span>
          <p className="text-[10px] font-light text-muted-dark leading-[1.9] tracking-[.06em] max-w-[220px] mb-5">
            Marque de mode contemporaine. Confection européenne, éditions limitées, sans compromis.
          </p>
          <div className="flex gap-[14px]">
            {['IG', 'TW', 'TK', 'PI'].map((s) => (
              <a
                key={s}
                href="#"
                className="text-[10px] font-medium text-muted-dark tracking-[.12em] uppercase transition-colors hover:text-gold"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Columns */}
        <div>
          <h5 className="font-space text-[8px] tracking-[.22em] text-gold uppercase mb-4">Navigation</h5>
          <ul className="list-none">
            {[
              { label: 'Nouveautés', to: '/shop' },
              { label: 'Collections', to: '/shop' },
              { label: 'Best Sellers', to: '/shop' },
              { label: 'Lookbook', to: '/lookbook' },
            ].map((link) => (
              <li key={link.label} className="mb-[9px]">
                <Link to={link.to} className="text-[10px] font-light text-muted-dark tracking-[.06em] transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="font-space text-[8px] tracking-[.22em] text-gold uppercase mb-4">Aide</h5>
          <ul className="list-none">
            {['Guide des tailles', 'Livraison', 'Retours', 'FAQ'].map((label) => (
              <li key={label} className="mb-[9px]">
                <a href="#" className="text-[10px] font-light text-muted-dark tracking-[.06em] transition-colors hover:text-cream">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="font-space text-[8px] tracking-[.22em] text-gold uppercase mb-4">Contact</h5>
          <ul className="list-none">
            {['Email', 'Instagram DM', 'WhatsApp', 'Showroom Paris'].map((label) => (
              <li key={label} className="mb-[9px]">
                <a href="#" className="text-[10px] font-light text-muted-dark tracking-[.06em] transition-colors hover:text-cream">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      {/* Bottom bar */}
      <div className="border-t border-border px-[52px] py-4 flex justify-between items-center font-space text-[7px] tracking-[.14em] text-muted-darker uppercase max-md:flex-col max-md:gap-2 max-md:px-4 max-md:text-center">
        <span>© 2026 Nova X — Tous droits réservés</span>
        <div className="flex gap-5 max-md:flex-wrap max-md:justify-center max-md:gap-3">
          {['Mentions légales', 'CGV', 'Confidentialité'].map((label) => (
            <a key={label} href="#" className="text-[7px] text-muted-darker tracking-[.14em] uppercase transition-colors hover:text-gold">
              {label}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
