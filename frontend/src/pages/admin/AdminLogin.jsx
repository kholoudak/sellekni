
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import authApi from '../../services/authApi'

function AdminLogin() {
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

      await authApi.post('/api/auth/login/', {
        email: email.trim(),
        password,
      }, {
        headers: { 'X-CSRFToken': csrfToken },
      })

      const userResponse = await authApi.get('/api/auth/me/')

      if (userResponse.data.role !== 'ADMIN') {
        setError("Accès refusé. Vous n'êtes pas administrateur.")
        return
      }

      navigate('/admin/dashboard')
    } catch (error) {
      console.error('Erreur connexion Admin :', error.response?.data || error)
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
            Espace administrateur
          </h1>

          <p className="mb-10 text-sm text-[#68738A] md:text-base">
            Connectez-vous pour accéder à votre espace de gestion.
          </p>

          <div className="w-full rounded-2xl border border-[#E5EAF2] bg-white p-7 shadow-sm md:p-10">
            <h2 className="mb-2 text-xl font-bold text-[#101D3A]">
              Connexion
            </h2>

            <p className="mb-8 text-sm text-[#68738A]">
              Veuillez saisir votre e-mail et votre mot de passe administrateur.
            </p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="admin-email" className="mb-2 block text-sm font-semibold text-[#101D3A]">
                Adresse e-mail
              </label>

              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse e-mail"
                required
                className="mb-5 w-full rounded-xl border border-[#E5EAF2] px-4 py-3 text-sm outline-none transition focus:border-[#FF8248] focus:ring-2 focus:ring-[#FF8248]/20"
              />

              <label htmlFor="admin-password" className="mb-2 block text-sm font-semibold text-[#101D3A]">
                Mot de passe
              </label>

              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Saisir votre mot de passe"
                required
                className="w-full rounded-xl border border-[#E5EAF2] px-4 py-3 text-sm outline-none transition focus:border-[#FF8248] focus:ring-2 focus:ring-[#FF8248]/20"
              />

              {error && (
                <p className="mt-3 text-sm text-red-600">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-6 w-full rounded-xl bg-[#FF8248] px-6 py-3 text-sm font-bold text-[#101D3A] transition hover:bg-[#F36F32] disabled:opacity-60"
              >
                {loading ? 'Connexion...' : 'Entrer'}
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AdminLogin
