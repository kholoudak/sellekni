
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import {
  professionals as initialProfessionals,
  categories as initialCategories,
} from '../../data/mockData'

const categoryIcons = [
  'wrench',
  'zap',
  'settings',
  'key-round',
  'thermometer',
  'hammer',
]

function AdminDashboard() {
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('pending')
  const [professionals, setProfessionals] = useState(initialProfessionals)
  const [categories, setCategories] = useState(initialCategories)

  const [newCategory, setNewCategory] = useState('')
  const [categoryError, setCategoryError] = useState('')
  const [editingCategory, setEditingCategory] = useState(null)
  const [editedName, setEditedName] = useState('')

  const pendingProfessionals = professionals.filter(
    (professional) => professional.status === 'pending'
  )

  const updateStatus = (id, status) => {
    setProfessionals((current) =>
      current.map((professional) =>
        professional.id === id
          ? { ...professional, status }
          : professional
      )
    )
  }

  const toggleActive = (id) => {
    setProfessionals((current) =>
      current.map((professional) =>
        professional.id === id
          ? { ...professional, active: !professional.active }
          : professional
      )
    )
  }

  const addCategory = (e) => {
    e.preventDefault()

    const name = newCategory.trim()

    if (!name) return

    const exists = categories.some(
      (category) => category.toLowerCase() === name.toLowerCase()
    )

    if (exists) {
      setCategoryError('Cette catégorie existe déjà.')
      return
    }

    setCategories((current) => [...current, name])
    setNewCategory('')
    setCategoryError('')
  }

  const renameCategory = (oldName) => {
    const name = editedName.trim()

    if (!name) return

    const exists = categories.some(
      (category) =>
        category.toLowerCase() === name.toLowerCase() &&
        category !== oldName
    )

    if (exists) {
      setCategoryError('Cette catégorie existe déjà.')
      return
    }

    setCategories((current) =>
      current.map((category) =>
        category === oldName ? name : category
      )
    )

    setEditingCategory(null)
    setEditedName('')
    setCategoryError('')
  }

  const deleteCategory = (categoryToDelete) => {
    setCategories((current) =>
      current.filter((category) => category !== categoryToDelete)
    )

    setEditingCategory(null)
    setCategoryError('')
  }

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

        {/* Navigation des onglets */}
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

        {/* Contenu principal */}
        <div className="min-h-[500px] rounded-2xl border border-[#E1E3E8] bg-white p-5 shadow-sm md:p-8">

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
                          {professional.name}
                        </h3>

                        <p className="mt-2 text-sm text-[#777777]">
                          {professional.job} · {professional.city} ·{' '}
                          {professional.price.toLocaleString('fr-FR')} DA ·{' '}
                          {professional.phone}
                        </p>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() =>
                            updateStatus(professional.id, 'approved')
                          }
                          className="rounded-full bg-[#C6F1DC] px-5 py-2 text-sm font-bold text-[#078447] hover:bg-[#AEE8CC]"
                        >
                          Approuver
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(professional.id, 'rejected')
                          }
                          className="rounded-full bg-[#F87575] px-5 py-2 text-sm font-bold text-[#101D3A] hover:bg-[#F15D5D]"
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
                      professional.status === 'approved' &&
                      professional.active

                    return (
                      <div
                        key={professional.id}
                        className="flex flex-col justify-between gap-4 border-b border-[#CFCFCF] px-2 py-5 last:border-b-0 md:flex-row md:items-center md:gap-6"
                      >
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-[#101D3A]">
                            {professional.name}
                          </h3>

                          <p className="mt-2 text-sm font-medium text-[#777777]">
                            {professional.job} · {professional.city} ·{' '}
                            {professional.price.toLocaleString('fr-FR')} DA ·{' '}
                            {professional.phone}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-3 md:gap-8">
                          <span
                            className={`min-w-[100px] rounded-full px-4 py-2 text-center text-xs font-bold ${
                              published
                                ? 'bg-[#C6F1DC] text-[#078447]'
                                : professional.status === 'pending'
                                  ? 'bg-[#FFF0D5] text-[#A66B13]'
                                  : 'bg-[#FDE1E1] text-[#C43D3D]'
                            }`}
                          >
                            {published
                              ? 'Publiée'
                              : professional.status === 'pending'
                                ? 'En attente'
                                : professional.status === 'rejected'
                                  ? 'Refusée'
                                  : 'Désactivée'}
                          </span>

                          <button
                            onClick={() => toggleActive(professional.id)}
                            disabled={professional.status !== 'approved'}
                            className={`min-w-[110px] rounded-full px-4 py-2.5 text-xs font-bold text-[#101D3A] shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${
                              professional.active
                                ? 'bg-[#F87575] hover:bg-[#F15D5D]'
                                : 'bg-[#C6F1DC] hover:bg-[#AEE8CC]'
                            }`}
                          >
                            {professional.active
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
                    key={category}
                    className="flex flex-col items-center gap-3 md:flex-row md:gap-4"
                  >
                    {/* Icône */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                      <span className="text-2xl text-[#101D3A]">
                        {index === 0 && <span>⚒️</span>}
                        {index === 1 && <span>⚡</span>}
                        {index === 2 && <span>⚙️</span>}
                        {index === 3 && <span>🔑</span>}
                        {index === 4 && <span>🌡️</span>}
                        {index === 5 && <span>🔨</span>}
                        {index > 5 && <span>🔧</span>}
                      </span>
                    </div>

                    {/* Nom de catégorie */}
                    <div className="flex min-w-0 flex-1 items-center">
                      {editingCategory === category ? (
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
                          {category}
                        </div>
                      )}
                    </div>

                    {/* Boutons */}
                    <div className="flex shrink-0 gap-2">
                      {editingCategory === category ? (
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
                              setEditingCategory(category)
                              setEditedName(category)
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

              {/* Erreur catégorie */}
              {categoryError && (
                <p className="mt-4 text-sm font-medium text-red-600">
                  {categoryError}
                </p>
              )}

              {/* Ajouter une catégorie */}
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
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AdminDashboard
