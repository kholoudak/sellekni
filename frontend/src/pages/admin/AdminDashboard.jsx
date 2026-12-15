
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import adminApi from '../../services/adminApi'
import profileApi from '../../services/profileApi'
import directoryApi from '../../services/directoryApi'
import adminDirectoryApi from '../../services/adminDirectoryApi'

const categoryIcons = ['⚒️', '⚡', '⚙️', '🔑', '🌡️', '🔨']

function AdminDashboard() {
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('pending')
  const [professionals, setProfessionals] = useState([])
  const [requests, setRequests] = useState([])
  const [categories, setCategories] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionLoading, setActionLoading] = useState(false)

  const [newCategory, setNewCategory] = useState('')
  const [categoryError, setCategoryError] = useState('')
  const [editingCategory, setEditingCategory] = useState(null)
  const [editedName, setEditedName] = useState('')

  // =====================================
  // CHARGEMENT DES DONNÉES
  // =====================================

  const loadData = async () => {
    setLoading(true)
    setError('')

    try {
      const [profilesResponse, requestsResponse, categoriesResponse] =
        await Promise.all([
          profileApi.get('/api/professionals/all/'),
          adminApi.get('/api/admin/requests/'),
          directoryApi.get('/api/directory/categories/'),
        ])

      setProfessionals(profilesResponse.data)
      setRequests(requestsResponse.data)
      setCategories(categoriesResponse.data)
    } catch (err) {
      console.error('Erreur chargement dashboard:', err)
      setError(
        err.response?.data?.detail ||
        'Impossible de charger les données du tableau de bord.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  // =====================================
  // DONNÉES ASSOCIÉES
  // =====================================

  const getRequest = (professionalId) =>
    requests.find(
      (request) => request.professional_id === professionalId
    )

  const getCategoryName = (categoryId) =>
    categories.find((category) => category.id === categoryId)?.name ||
    'Catégorie inconnue'

  const pendingProfessionals = professionals.filter((professional) => {
    const request = getRequest(professional.id)

    return (
      professional.status === 'PENDING' &&
      request?.status === 'PENDING'
    )
  })

  // =====================================
  // APPROUVER UNE FICHE
  // =====================================

  const approveProfessional = async (professional) => {
    const request = getRequest(professional.id)

    if (!request) {
      alert('Aucune demande de modération trouvée.')
      return
    }

    if (!window.confirm(
      `Voulez-vous approuver la fiche de ${professional.full_name} ?`
    )) return

    setActionLoading(true)

    try {
      await adminApi.post(
        `/api/admin/requests/${request.id}/approve/`,
        {}
      )

      await loadData()
    } catch (err) {
      console.error(err)
      alert(
        err.response?.data?.detail ||
        "Impossible d'approuver cette fiche."
      )
    } finally {
      setActionLoading(false)
    }
  }

  // =====================================
  // REFUSER UNE FICHE
  // =====================================

  const rejectProfessional = async (professional) => {
    const request = getRequest(professional.id)

    if (!request) {
      alert('Aucune demande de modération trouvée.')
      return
    }

    const reason = window.prompt(
      `Indiquez le motif du refus pour ${professional.full_name} :`
    )

    if (reason === null) return

    if (!reason.trim()) {
      alert('Le motif du refus est obligatoire.')
      return
    }

    setActionLoading(true)

    try {
      await adminApi.post(
        `/api/admin/requests/${request.id}/reject/`,
        { reason: reason.trim() }
      )

      await loadData()
    } catch (err) {
      console.error(err)
      alert(
        err.response?.data?.detail ||
        "Impossible de refuser cette fiche."
      )
    } finally {
      setActionLoading(false)
    }
  }

  // =====================================
  // ACTIVER / DÉSACTIVER
  // =====================================

  const toggleActive = async (professional) => {
    const action = professional.is_active ? 'désactiver' : 'réactiver'

    if (!window.confirm(
      `Voulez-vous ${action} la fiche de ${professional.full_name} ?`
    )) return

    setActionLoading(true)

    try {
      const endpoint = professional.is_active
        ? `/api/admin/professionals/${professional.id}/deactivate/`
        : `/api/admin/professionals/${professional.id}/reactivate/`

      await adminApi.post(endpoint, {})

      await loadData()
    } catch (err) {
      console.error(err)
      alert(
        err.response?.data?.detail ||
        `Impossible de ${action} cette fiche.`
      )
    } finally {
      setActionLoading(false)
    }
  }

  // =====================================
  // CATÉGORIES : AJOUTER
  // =====================================

  const addCategory = async (e) => {
    e.preventDefault()

    const name = newCategory.trim()

    if (!name) return

    if (name.length > 100) {
      setCategoryError('Le nom ne doit pas dépasser 100 caractères.')
      return
    }

    const exists = categories.some(
      (category) => category.name.toLowerCase() === name.toLowerCase()
    )

    if (exists) {
      setCategoryError('Cette catégorie existe déjà.')
      return
    }

    try {
      await directoryApi.post('/api/directory/categories/', {
        name,
        description: '',
      })

      setNewCategory('')
      setCategoryError('')
      await loadData()
    } catch (err) {
      console.error(err)
      setCategoryError(
        err.response?.data?.name?.[0] ||
        err.response?.data?.detail ||
        "Impossible d'ajouter cette catégorie."
      )
    }
  }

  // =====================================
  // CATÉGORIES : RENOMMER
  // =====================================

  const renameCategory = async (category) => {
    const name = editedName.trim()

    if (!name) return

    if (name.length > 100) {
      setCategoryError('Le nom ne doit pas dépasser 100 caractères.')
      return
    }

    const exists = categories.some(
      (item) =>
        item.name.toLowerCase() === name.toLowerCase() &&
        item.id !== category.id
    )

    if (exists) {
      setCategoryError('Cette catégorie existe déjà.')
      return
    }

    try {
      await directoryApi.patch(
        `/api/directory/categories/${category.id}/`,
        { name }
      )

      setEditingCategory(null)
      setEditedName('')
      setCategoryError('')
      await loadData()
    } catch (err) {
      console.error(err)
      setCategoryError(
        err.response?.data?.name?.[0] ||
        err.response?.data?.detail ||
        'Impossible de renommer cette catégorie.'
      )
    }
  }

  // =====================================
  // CATÉGORIES : SUPPRIMER
  // =====================================

  const deleteCategory = async (category) => {
    if (!window.confirm(
      `Voulez-vous supprimer la catégorie "${category.name}" ?`
    )) return

    try {
      await directoryApi.delete(
        `/api/directory/categories/${category.id}/`
      )

      setEditingCategory(null)
      setCategoryError('')
      await loadData()
    } catch (err) {
      console.error(err)
      setCategoryError(
        err.response?.data?.detail ||
        'Impossible de supprimer cette catégorie.'
      )
    }
  }

  // =====================================
  // DÉCONNEXION
  // =====================================

  const logout = () => {
    navigate('/admin')
  }

  const tabs = [
    {
      id: 'pending',
      label: `À valider (${pendingProfessionals.length})`,
    },
    {
      id: 'all',
      label: 'Toutes les fiches',
    },
    {
      id: 'categories',
      label: 'Catégories',
    },
  ]

  // =====================================
  // AFFICHAGE
  // =====================================

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="mx-auto w-full max-w-[1400px] flex-1 px-5 py-5 md:px-10">

        {/* En-tête */}
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <div className="mb-2 h-1 w-10 rounded-full bg-[#FF8248]" />

            <h1 className="text-2xl font-extrabold text-[#101D3A] md:text-3xl">
              Administration
            </h1>
          </div>

          <button
            onClick={logout}
            className="rounded-full bg-[#F2F3F7] px-6 py-3 text-sm font-bold text-[#101D3A] shadow-sm transition hover:bg-[#E8EAF0]"
          >
            Se déconnecter
          </button>
        </div>

        {/* Navigation */}
        <div className="mb-4 flex flex-wrap items-center gap-2 rounded-full bg-[#F1F2F4] p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-[#101D3A] text-white'
                  : 'bg-transparent text-[#101D3A] hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Contenu */}
        <div className="min-h-[500px] rounded-2xl border border-[#E1E3E8] bg-white p-5 shadow-sm md:p-8">

          {loading ? (
            <p className="py-16 text-center font-semibold text-[#101D3A]">
              Chargement des données...
            </p>
          ) : error ? (
            <div className="py-16 text-center">
              <p className="font-semibold text-red-600">{error}</p>
              <button
                onClick={loadData}
                className="mt-4 rounded-full bg-[#101D3A] px-6 py-3 text-sm font-bold text-white"
              >
                Réessayer
              </button>
            </div>
          ) : (
            <>
              {/* ONGLET À VALIDER */}
              {activeTab === 'pending' && (
                <section>
                  {pendingProfessionals.length === 0 ? (
                    <div className="py-16 text-center">
                      <p className="font-semibold text-[#101D3A]">
                        Aucune fiche en attente.
                      </p>

                      <p className="mt-2 text-sm text-[#81899A]">
                        Les nouvelles demandes apparaîtront ici.
                      </p>
                    </div>
                  ) : (
                    <div>
                      {pendingProfessionals.map((professional) => (
                        <div
                          key={professional.id}
                          className="flex flex-col justify-between gap-4 border-b border-[#D8D8D8] py-5 md:flex-row md:items-center"
                        >
                          <div>
                            <h3 className="font-bold text-[#101D3A]">
                              {professional.full_name}
                            </h3>

                            <p className="mt-2 text-sm text-[#777777]">
                              {getCategoryName(professional.category_id)}
                              {' · '}
                              {professional.city}
                              {' · '}
                              {Number(professional.budget_min).toLocaleString('fr-FR')}
                              {' - '}
                              {Number(professional.budget_max).toLocaleString('fr-FR')}
                              {' DA · '}
                              {professional.phone}
                            </p>
                          </div>

                          <div className="flex gap-3">
                            <button
                              disabled={actionLoading}
                              onClick={() => approveProfessional(professional)}
                              className="rounded-full bg-[#C6F1DC] px-5 py-2 text-sm font-bold text-[#078447] hover:bg-[#AEE8CC] disabled:opacity-50"
                            >
                              Approuver
                            </button>

                            <button
                              disabled={actionLoading}
                              onClick={() => rejectProfessional(professional)}
                              className="rounded-full bg-[#F87575] px-5 py-2 text-sm font-bold text-[#101D3A] hover:bg-[#F15D5D] disabled:opacity-50"
                            >
                              Refuser
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* ONGLET TOUTES LES FICHES */}
              {activeTab === 'all' && (
                <section>
                  {professionals.length === 0 ? (
                    <p className="py-16 text-center text-sm text-[#777777]">
                      Aucune fiche professionnelle.
                    </p>
                  ) : (
                    <div className="px-1">
                      {professionals.map((professional) => {
                        const published =
                          professional.status === 'APPROVED' &&
                          professional.is_active

                        const statusLabel =
                          published
                            ? 'Publiée'
                            : professional.status === 'PENDING'
                              ? 'En attente'
                              : professional.status === 'REJECTED'
                                ? 'Refusée'
                                : 'Désactivée'

                        return (
                          <div
                            key={professional.id}
                            className="flex flex-col justify-between gap-4 border-b border-[#CFCFCF] px-2 py-5 last:border-b-0 md:flex-row md:items-center md:gap-6"
                          >
                            <div className="min-w-0 flex-1">
                              <h3 className="font-bold text-[#101D3A]">
                                {professional.full_name}
                              </h3>

                              <p className="mt-2 text-sm font-medium text-[#777777]">
                                {getCategoryName(professional.category_id)}
                                {' · '}
                                {professional.city}
                                {' · '}
                                {Number(professional.budget_min).toLocaleString('fr-FR')}
                                {' - '}
                                {Number(professional.budget_max).toLocaleString('fr-FR')}
                                {' DA · '}
                                {professional.phone}
                              </p>

                              {professional.status === 'REJECTED' &&
                                professional.rejection_reason && (
                                  <p className="mt-2 text-sm text-red-600">
                                    Motif : {professional.rejection_reason}
                                  </p>
                                )}
                            </div>

                            <div className="flex shrink-0 items-center gap-3 md:gap-8">
                              <span
                                className={`min-w-[100px] rounded-full px-4 py-2 text-center text-xs font-bold ${
                                  published
                                    ? 'bg-[#C6F1DC] text-[#078447]'
                                    : professional.status === 'PENDING'
                                      ? 'bg-[#FFF0D5] text-[#A66B13]'
                                      : 'bg-[#FDE1E1] text-[#C43D3D]'
                                }`}
                              >
                                {statusLabel}
                              </span>

                              <button
                                onClick={() => toggleActive(professional)}
                                disabled={
                                  actionLoading ||
                                  professional.status !== 'APPROVED'
                                }
                                className={`min-w-[110px] rounded-full px-4 py-2.5 text-xs font-bold text-[#101D3A] shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${
                                  professional.is_active
                                    ? 'bg-[#F87575] hover:bg-[#F15D5D]'
                                    : 'bg-[#C6F1DC] hover:bg-[#AEE8CC]'
                                }`}
                              >
                                {professional.is_active
                                  ? 'Désactiver'
                                  : 'Réactiver'}
                              </button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </section>
              )}

              {/* ONGLET CATÉGORIES */}
              {activeTab === 'categories' && (
                <section>
                  <div className="space-y-5">
                    {categories.map((category, index) => (
                      <div
                        key={category.id}
                        className="flex flex-col items-center gap-3 md:flex-row md:gap-4"
                      >
                        {/* Icône */}
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                          <span className="text-2xl text-[#101D3A]">
                            {categoryIcons[index] || '🔧'}
                          </span>
                        </div>

                        {/* Nom */}
                        <div className="flex min-w-0 flex-1 items-center">
                          {editingCategory === category.id ? (
                            <input
                              value={editedName}
                              onChange={(e) => {
                                setEditedName(e.target.value)
                                setCategoryError('')
                              }}
                              className="h-[58px] w-full rounded-2xl border border-[#D9DCE2] px-5 text-sm font-semibold text-[#101D3A] outline-none focus:border-[#FF8248]"
                            />
                          ) : (
                            <div className="flex h-[58px] w-full items-center rounded-2xl border border-[#D9DCE2] px-5 text-sm font-semibold text-[#101D3A] shadow-sm">
                              {category.name}
                            </div>
                          )}
                        </div>

                        {/* Boutons */}
                        <div className="flex shrink-0 gap-2">
                          {editingCategory === category.id ? (
                            <>
                              <button
                                onClick={() => renameCategory(category)}
                                className="rounded-full border border-[#D9DCE2] px-5 py-2.5 text-xs font-bold text-[#101D3A] hover:bg-[#F1F2F4]"
                              >
                                Enregistrer
                              </button>

                              <button
                                onClick={() => {
                                  setEditingCategory(null)
                                  setEditedName('')
                                  setCategoryError('')
                                }}
                                className="rounded-full border border-[#D9DCE2] px-5 py-2.5 text-xs font-bold text-[#101D3A] hover:bg-[#F1F2F4]"
                              >
                                Annuler
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => {
                                  setEditingCategory(category.id)
                                  setEditedName(category.name)
                                  setCategoryError('')
                                }}
                                className="min-w-[100px] rounded-full border border-[#D9DCE2] px-5 py-2.5 text-xs font-bold text-[#101D3A] shadow-sm hover:bg-[#F1F2F4]"
                              >
                                Renommer
                              </button>

                              <button
                                onClick={() => deleteCategory(category)}
                                className="min-w-[100px] rounded-full border border-[#D9DCE2] px-5 py-2.5 text-xs font-bold text-[#101D3A] shadow-sm hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                              >
                                Supprimer
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Erreur */}
                  {categoryError && (
                    <p className="mt-4 text-sm font-medium text-red-600">
                      {categoryError}
                    </p>
                  )}

                  {/* Ajouter */}
                  <form
                    onSubmit={addCategory}
                    className="mt-8 flex flex-col gap-3 rounded-2xl p-1 sm:flex-row sm:items-center"
                  >
                    <input
                      type="text"
                      value={newCategory}
                      onChange={(e) => {
                        setNewCategory(e.target.value)
                        setCategoryError('')
                      }}
                      placeholder="Nouvelle Catégorie"
                      maxLength={100}
                      className="h-[58px] min-w-0 flex-1 rounded-2xl border border-[#D9DCE2] px-5 text-sm outline-none placeholder:text-[#8991A3] focus:border-[#FF8248]"
                    />

                    <button
                      type="submit"
                      className="rounded-full bg-[#FF8248] px-8 py-3 text-sm font-bold text-[#101D3A] shadow-sm transition hover:bg-[#F36F32]"
                    >
                      Ajouter
                    </button>
                  </form>
                </section>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AdminDashboard
