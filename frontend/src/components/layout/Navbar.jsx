
import { Link, NavLink } from 'react-router-dom'
import logo from '../../assets/logo-sellekni.png'

function Navbar() {
  return (
    <header className="w-full bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">

        {/* Logo officiel */}
        <Link to="/" className="block">
          <img
            src={logo}
            alt="Sellekni Urgent"
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-1 rounded-full bg-[#F3F4F6] p-1">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-full px-3 py-2 text-xs transition ${
                isActive
                  ? 'bg-[#0D1B3A] text-white'
                  : 'text-[#0D1B3A] hover:bg-white'
              }`
            }
          >
            Accueil
          </NavLink>

          <NavLink
            to="/recherche"
            className={({ isActive }) =>
              `rounded-full px-3 py-2 text-xs transition ${
                isActive
                  ? 'bg-[#0D1B3A] text-white'
                  : 'text-[#0D1B3A] hover:bg-white'
              }`
            }
          >
            Rechercher
          </NavLink>

          <NavLink
            to="/pro"
            className={({ isActive }) =>
              `rounded-full px-3 py-2 text-xs transition ${
                isActive
                  ? 'bg-[#0D1B3A] text-white'
                  : 'text-[#0D1B3A] hover:bg-white'
              }`
            }
          >
            Espace pro
          </NavLink>

        </div>
      </nav>

      {/* Ligne fine sous la Navbar */}
      <div className="h-px w-full bg-[#E8EBF1]" />
    </header>
  )
}

export default Navbar
