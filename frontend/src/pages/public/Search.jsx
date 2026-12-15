
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import directoryApi from '../../services/directoryApi'

const getResults = (data) => {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.results)) return data.results
  return []
}

const normalize = (value) =>
  String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

const getCategoryName = (professional, categories) => {
  if (professional.category_name) return professional.category_name
  if (professional.category?.name) return professional.category.name

  const category = categories.find(
    (item) => String(item.id) === String(professional.category_id)
  )

  return category?.name || 'Métier non renseigné'
}

const getInitials = (name) => {
  return String(name || 'P')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

function Search() {
  const [searchParams] = useSearchParams()

  const [professionals, setProfessionals] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  const [selectedCity, setSelectedCity] = useState('Toutes les villes')
  const [maxBudget, setMaxBudget] = useState(10000)
  const [availableOnly, setAvailableOnly] = useState(false)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadDirectory = async () => {
      try {
        setLoading(true)
        setError('')

        const [professionalsResponse, categoriesResponse] =
          await Promise.all([
            directoryApi.get('/api/directory/professionals/'),
            directoryApi.get('/api/directory/categories/'),
          ])

        const professionalsData = getResults(professionalsResponse.data)
        const categoriesData = getResults(categoriesResponse.data)

        // Afficher uniquement les profils approuvés et actifs.
        const publicProfessionals = professionalsData.filter(
          (professional) =>
            professional.status === 'APPROVED' &&
            professional.is_active === true
        )

        setProfessionals(publicProfessionals)
        setCategories(
          categoriesData.filter((category) => category.is_active !== false)
        )
      } catch (err) {
        console.error('Erreur chargement Directory:', err)
        setError(
          "Impossible de charger les professionnels. Vérifie que le service Directory fonctionne."
        )
      } finally {
        setLoading(false)
      }
    }

    loadDirectory()
  }, [])

  const availableCategories = useMemo(() => {
    const categoryNames = categories
      .map((category) => category.name)
      .filter(Boolean)

    return ['Tous', ...new Set(categoryNames)]
  }, [categories])

  const cities = useMemo(() => {
    const cityNames = professionals
      .map((professional) => professional.city)
      .filter(Boolean)

    return [
      'Toutes les villes',
      ...new Set(cityNames.sort((a, b) => a.localeCompare(b, 'fr'))),
    ]
  }, [professionals])

  useEffect(() => {
    const requestedCategory = searchParams.get('category')

    if (!requestedCategory) {
      setSelectedCategory('Tous')
      return
    }

    const matchingCategory = availableCategories.find(
      (category) => normalize(category) === normalize(requestedCategory)
    )

    setSelectedCategory(matchingCategory || 'Tous')
  }, [searchParams, availableCategories])

  const filteredProfessionals = useMemo(() => {
    return professionals.filter((professional) => {
      const categoryName = getCategoryName(professional, categories)

      const matchesCategory =
        selectedCategory === 'Tous' ||
        normalize(categoryName) === normalize(selectedCategory)

      const matchesCity =
        selectedCity === 'Toutes les villes' ||
        professional.city === selectedCity

      // Le budget maximum du client doit couvrir le budget minimum du professionnel.
      const minimumPrice = Number(professional.budget_min ?? 0)
      const matchesBudget = minimumPrice <= maxBudget

      const isAvailable =
        professional.availability === true ||
        professional.availability === 'true'

      const matchesAvailability = !availableOnly || isAvailable

      return (
        matchesCategory &&
        matchesCity &&
        matchesBudget &&
        matchesAvailability
      )
    })
  }, [
    professionals,
    categories,
    selectedCategory,
    selectedCity,
    maxBudget,
    availableOnly,
  ])

  const resetFilters = () => {
    setSelectedCategory('Tous')
    setSelectedCity('Toutes les villes')
    setMaxBudget(10000)
    setAvailableOnly(false)
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="mx-auto max-w-5xl px-5 pb-12 pt-7">
        <div className="mb-6">
          <div className="mb-2 h-[3px] w-6 rounded-full bg-[#F47745]" />
          <h1 className="text-xl font-extrabold tracking-tight text-[#101D3A]">
            Trouver un professionnel
          </h1>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[235px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-[#E7EAF0] bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-xs font-bold text-[#172747]">
              Catégories
            </h2>

            <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F4F5F8] p-2">
              {availableCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-2 py-2 text-left text-[11px] font-semibold transition-all ${
                    selectedCategory === category
                      ? 'bg-[#102044] text-white shadow-sm'
                      : 'text-[#394762] hover:bg-white hover:text-[#F47745]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mb-5">
              <label
                htmlFor="city"
                className="mb-2 block text-xs font-bold text-[#253452]"
              >
                Ville
              </label>

              <select
                id="city"
                value={selectedCity}
                onChange={(event) => setSelectedCity(event.target.value)}
                className="w-full rounded-xl border border-[#E3E7EE] bg-white px-3 py-2.5 text-xs text-[#34415B] outline-none transition focus:border-[#F47745] focus:ring-2 focus:ring-[#F47745]/10"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor="budget"
                  className="text-xs font-bold text-[#253452]"
                >
                  Budget maximum
                </label>

                <span className="text-[10px] font-bold text-[#F47745]">
                  {maxBudget.toLocaleString('fr-FR')} DA
                </span>
              </div>

              <input
                id="budget"
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={maxBudget}
                onChange={(event) =>
                  setMaxBudget(Number(event.target.value))
                }
                className="w-full cursor-pointer accent-[#F47745]"
              />

              <div className="flex justify-between text-[10px] text-[#8791A5]">
                <span>1 000 DA</span>
                <span>10 000 DA</span>
              </div>
            </div>

            <div className="border-t border-[#EEF0F4] pt-4">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#253452]">
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(event) =>
                    setAvailableOnly(event.target.checked)
                  }
                  className="h-4 w-4 cursor-pointer accent-[#F47745]"
                />
                Disponibilité déclarée
              </label>
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 w-full rounded-xl border border-[#F47745]/30 py-2 text-xs font-semibold text-[#E66E3C] transition hover:bg-[#FFF3ED]"
            >
              Réinitialiser les filtres
            </button>
          </aside>

          <section>
            {loading ? (
              <p className="py-12 text-center text-sm text-[#71809A]">
                Chargement des professionnels...
              </p>
            ) : error ? (
              <div className="rounded-2xl border border-red-200 px-4 py-8 text-center">
                <p className="text-sm font-semibold text-red-600">{error}</p>
              </div>
            ) : (
              <>
                <p className="mb-4 text-xs text-[#71809A]">
                  <span className="font-bold text-[#172747]">
                    {filteredProfessionals.length}
                  </span>{' '}
                  professionnel
                  {filteredProfessionals.length > 1 ? 's' : ''} trouvé
                  {filteredProfessionals.length > 1 ? 's' : ''}
                </p>

                <div className="space-y-2.5">
                  {filteredProfessionals.map((professional) => {
                    const name =
                      professional.full_name ||
                      professional.name ||
                      'Professionnel'

                    const categoryName = getCategoryName(
                      professional,
                      categories
                    )

                    const experience =
                      professional.experience_years ??
                      professional.experience ??
                      0

                    const price = Number(professional.budget_min ?? 0)

                    const isAvailable =
                      professional.availability === true ||
                      professional.availability === 'true'

                    return (
                      <Link
                        key={professional.id}
                        to={`/professionnel/${professional.id}`}
                        aria-label={`Voir le profil de ${name}`}
                        className="group flex min-h-[82px] items-center justify-between gap-3 rounded-2xl border border-[#E8EBF1] bg-white px-3 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F47745]/40 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#F47745]/40 sm:px-4"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102044] text-[11px] font-extrabold text-[#F47745] shadow-sm">
                            {getInitials(name)}
                          </div>

                          <div className="min-w-0">
                            <h2 className="truncate text-xs font-bold text-[#142342]">
                              {name}
                            </h2>

                            <p className="mt-1 text-[10px] text-[#71809A]">
                              {categoryName} · {professional.city} ·{' '}
                              {experience} ans d'expérience
                            </p>

                            <span
                              className={`mt-1.5 inline-flex rounded-full px-2.5 py-1 text-[9px] font-semibold ${
                                isAvailable
                                  ? 'bg-[#E1F5E9] text-[#25804C]'
                                  : 'bg-[#EEF0F4] text-[#7B8495]'
                              }`}
                            >
                              {isAvailable
                                ? '● Se dit disponible'
                                : '● Se dit indisponible'}
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="rounded-full bg-[#F4F5F7] px-2.5 py-2 text-[10px] font-bold text-[#26334E]">
                            dès {price.toLocaleString('fr-FR')} DA
                          </span>

                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F7] text-lg font-bold text-[#26334E] transition group-hover:bg-[#F47745] group-hover:text-white">
                            ›
                          </span>
                        </div>
                      </Link>
                    )
                  })}

                  {filteredProfessionals.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-[#DDE2EA] px-4 py-12 text-center">
                      <p className="text-sm font-bold text-[#253452]">
                        Aucun professionnel trouvé
                      </p>

                      <p className="mt-2 text-xs text-[#8791A5]">
                        Essaie de modifier tes filtres.
                      </p>
                    </div>
                  )}
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Search
