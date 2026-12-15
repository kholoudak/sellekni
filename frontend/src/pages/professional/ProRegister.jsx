

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import authApi from '../../services/authApi'

function ProRegister() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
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

    try {
      // Récupérer le cookie CSRF
      await authApi.get('/api/auth/csrf/')

      const csrfCookie = document.cookie
        .split('; ')
        .find((row) => row.startsWith('csrftoken='))
        ?.split('=')[1]

      // Envoyer les données au backend
      await authApi.post(
        '/api/auth/register/',
        {
          email: email.trim(),
          password,
          role: 'PROFESSIONAL',
        },
        {
          headers: csrfCookie
            ? { 'X-CSRFToken': decodeURIComponent(csrfCookie) }
            : {},
        }
      )

      alert('Compte créé avec succès !')
      navigate('/pro/fiche')

    } catch (error) {
      console.error('Erreur inscription :', error)

      const data = error.response?.data

      alert(
        data?.email?.[0] ||
        data?.password?.[0] ||
        data?.detail ||
        "Erreur lors de la création du compte."
      )
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex flex-1 flex-col px-6 py-12">
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center">

          <div className="mb-3 h-1 w-10 rounded-full bg-[#FF8248]" />

          <h1 className="mb-3 text-3xl font-extrabold text-[#101D3A] md:text-4xl">
            Créer mon compte
          </h1>

          <p className="mb-10 text-sm text-[#68738A] md:text-base">
            Inscrivez-vous pour accéder à votre espace professionnel.
          </p>

          <div className="w-full rounded-2xl border border-[#E5EAF2] bg-white p-7 shadow-sm md:p-10">

            <h2 className="mb-2 text-xl font-bold text-[#101D3A]">
              Inscription professionnelle
            </h2>

            <p className="mb-8 text-sm text-[#68738A]">
              Veuillez renseigner vos informations pour créer votre compte.
            </p>

            <form onSubmit={handleSubmit}>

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

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-[#101D3A]"
                >
                  Mot de passe (6 caractères minimum)
                </label>

                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Créer un mot de passe"
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-[#E5EAF2] px-4 py-3 text-sm outline-none transition focus:border-[#FF8248] focus:ring-2 focus:ring-[#FF8248]/20"
                />
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-[#FF8248] px-6 py-3 text-sm font-bold text-[#101D3A] transition hover:bg-[#F36F32]"
              >
                Créer mon compte
              </button>

              <div className="mt-6 text-center text-sm text-[#68738A]">
                Vous avez déjà un compte ?
                {' '}
                <Link
                  to="/pro"
                  className="font-bold text-[#FF8248] transition hover:underline"
                >
                  Se connecter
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

export default ProRegister

