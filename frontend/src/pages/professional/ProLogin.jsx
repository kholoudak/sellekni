
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'

function ProLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
  e.preventDefault()

  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/

  if (!gmailRegex.test(email.trim())) {
    alert('Veuillez saisir une adresse Gmail valide.')
    return
  }

  if (password.length < 6) {
    alert('Le mot de passe doit contenir au moins 6 caractères.')
    return
  }

  navigate('/pro/fiche')
}

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex flex-1 flex-col px-6 py-12">
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center">

          <div className="mb-3 h-1 w-10 rounded-full bg-[#FF8248]" />

          <h1 className="mb-3 text-3xl font-extrabold text-[#101D3A] md:text-4xl">
            Espace professionnel
          </h1>

          <p className="mb-10 text-sm text-[#68738A] md:text-base">
            Connectez-vous pour gérer votre fiche professionnelle.
          </p>

          <div className="w-full rounded-2xl border border-[#E5EAF2] bg-white p-7 shadow-sm md:p-10">

            <h2 className="mb-2 text-xl font-bold text-[#101D3A]">
              Connexion
            </h2>

            <p className="mb-8 text-sm text-[#68738A]">
              Veuillez saisir vos identifiants pour accéder à votre espace.
            </p>

            <form onSubmit={handleSubmit}>

              {/* E-mail */}
              <div className="mb-6">
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#101D3A]"
                >
                  E-mail
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Saisir votre adresse e-mail"
                  required
                  className="w-full rounded-xl border border-[#E5EAF2] px-4 py-3 text-sm outline-none transition focus:border-[#FF8248] focus:ring-2 focus:ring-[#FF8248]/20"
                />
              </div>

              {/* Mot de passe */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-[#101D3A]"
                >
                  Mot de passe
                </label>

                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Saisir votre mot de passe"
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-[#E5EAF2] px-4 py-3 text-sm outline-none transition focus:border-[#FF8248] focus:ring-2 focus:ring-[#FF8248]/20"
                />
              </div>

              {/* Bouton connexion */}
              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-[#FF8248] px-6 py-3 text-sm font-bold text-[#101D3A] transition hover:bg-[#F36F32]"
              >
                Se connecter
              </button>

              {/* Inscription */}
              <div className="mt-6 text-center text-sm text-[#68738A]">
                Pas encore de compte ?
                {' '}
                <Link
                  to="/pro/inscription"
                  className="font-bold text-[#FF8248] transition hover:underline"
                >
                  Créer un compte
                </Link>
              </div>

            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ProLogin
