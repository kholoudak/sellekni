
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import authApi from '../../services/authApi'

function ProLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const csrfResponse = await authApi.get('/api/auth/csrf/')
      const csrfToken = csrfResponse.data.csrfToken

      await authApi.post(
        '/api/auth/login/',
        {
          email: email.trim(),
          password,
        },
        {
          headers: {
            'X-CSRFToken': csrfToken,
          },
        }
      )

      const userResponse = await authApi.get('/api/auth/me/')

      if (userResponse.data.role !== 'PROFESSIONAL') {
        setError("Accès refusé. Ce compte n'est pas un compte professionnel.")
        return
      }

      navigate('/pro/fiche')

    } catch (error) {
      console.error(
        'Erreur connexion Professionnel :',
        error.response?.data || error
      )

      setError(
        error.response?.data?.detail ||
        'Échec de connexion. Vérifiez vos identifiants.'
      )
    } finally {
      setLoading(false)
    }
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
              Veuillez saisir vos identifiants professionnels.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="mb-6">
                <label htmlFor="pro-email"
                  className="mb-2 block text-sm font-semibold text-[#101D3A]">
                  E-mail
                </label>

                <input
                  id="pro-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Saisir votre adresse e-mail"
                  required
                  className="w-full rounded-xl border border-[#E5EAF2] px-4 py-3 text-sm outline-none transition focus:border-[#FF8248] focus:ring-2 focus:ring-[#FF8248]/20"
                />
              </div>

              <div>
                <label htmlFor="pro-password"
                  className="mb-2 block text-sm font-semibold text-[#101D3A]">
                  Mot de passe
                </label>

                <input
                  id="pro-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Saisir votre mot de passe"
                  required
                  className="w-full rounded-xl border border-[#E5EAF2] px-4 py-3 text-sm outline-none transition focus:border-[#FF8248] focus:ring-2 focus:ring-[#FF8248]/20"
                />
              </div>

              {error && (
                <p className="mt-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-6 w-full rounded-xl bg-[#FF8248] px-6 py-3 text-sm font-bold text-[#101D3A] transition hover:bg-[#F36F32] disabled:opacity-60"
              >
                {loading ? 'Connexion...' : 'Entrer'}
              </button>

            </form>

            <p className="mt-6 text-center text-sm text-[#68738A]">
              Vous n'avez pas encore de compte ?{' '}
              <Link to="/pro/inscription" className="font-bold text-[#FF8248]">
                S'inscrire
              </Link>
            </p>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ProLogin
