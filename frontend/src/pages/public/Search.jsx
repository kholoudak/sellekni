
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'

const professionals = [
  { id: 1, name: 'Karim Benali', initials: 'KB', job: 'Plomberie', city: 'Alger', experience: 12, price: 1500, available: true },
  { id: 2, name: 'Yacine Merabet', initials: 'YM', job: 'Plomberie', city: 'Oran', experience: 8, price: 1200, available: false },
  { id: 3, name: 'Samir Haddad', initials: 'SH', job: 'Électricité', city: 'Alger', experience: 16, price: 2000, available: true },
  { id: 4, name: 'Nadia Cherif', initials: 'NC', job: 'Électricité', city: 'Constantine', experience: 5, price: 1800, available: true },
  { id: 5, name: 'Amine Boudiaf', initials: 'AB', job: 'Mécanique', city: 'Blida', experience: 10, price: 2500, available: true },
  { id: 6, name: 'Lilia Touati', initials: 'LT', job: 'Mécanique', city: 'Boumerdès', experience: 7, price: 3000, available: false },
  { id: 7, name: 'Rachid Mansouri', initials: 'RM', job: 'Serrurerie', city: 'Alger', experience: 10, price: 2800, available: true },
  { id: 8, name: 'Sofiane Kaci', initials: 'SK', job: 'Serrurerie', city: 'Annaba', experience: 6, price: 1500, available: true },
  { id: 9, name: 'Meriem Slimani', initials: 'MS', job: 'Chauffage & clim', city: 'Sétif', experience: 11, price: 3000, available: false },
  { id: 10, name: 'Walid Zerrouki', initials: 'WZ', job: 'Chauffage & clim', city: 'Tizi-Ouzou', experience: 13, price: 3500, available: true },
  { id: 11, name: 'Anis Belkacem', initials: 'AB', job: 'Réparations générales', city: 'Béjaïa', experience: 9, price: 1900, available: true },
  { id: 12, name: 'Houda Rahmani', initials: 'HR', job: 'Réparations générales', city: 'Blida', experience: 5, price: 1200, available: true },
]

const categories = [
  'Tous',
  'Plomberie',
  'Électricité',
  'Mécanique',
  'Serrurerie',
  'Chauffage & clim',
  'Réparations générales',
]

const cities = [
  'Toutes les villes',
  'Alger',
  'Boumerdès',
  'Bordj Menaïel',
  'Oran',
  'Constantine',
  'Blida',
  'Annaba',
  'Sétif',
  'Tizi-Ouzou',
  'Béjaïa',
  'Tipaza',
  'Tlemcen',
  'Batna',
  'Biskra',
  'Chlef',
  'Mostaganem',
  'Djelfa',
  'Médéa',
  'Bouira',
  'Skikda',
  'Jijel',
  'Mascara',
  'Tiaret',
  'Laghouat',
  'Ghardaïa',
  'Ouargla',
  'Adrar',
]

function Search() {
  const [searchParams] = useSearchParams()

  const initialCategory = categories.includes(searchParams.get('category'))
    ? searchParams.get('category')
    : 'Tous'

  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedCity, setSelectedCity] = useState('Toutes les villes')
  const [maxBudget, setMaxBudget] = useState(10000)
  const [availableOnly, setAvailableOnly] = useState(false)

  const filteredProfessionals = useMemo(() => {
    return professionals.filter((professional) => {
      const matchesCategory =
        selectedCategory === 'Tous' ||
        professional.job === selectedCategory

      const matchesCity =
        selectedCity === 'Toutes les villes' ||
        professional.city === selectedCity

      const matchesBudget = professional.price <= maxBudget

      const matchesAvailability =
        !availableOnly || professional.available

      return (
        matchesCategory &&
        matchesCity &&
        matchesBudget &&
        matchesAvailability
      )
    })
  }, [selectedCategory, selectedCity, maxBudget, availableOnly])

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
              {categories.map((category) => (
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
              onClick={() => {
                setSelectedCategory('Tous')
                setSelectedCity('Toutes les villes')
                setMaxBudget(10000)
                setAvailableOnly(false)
              }}
              className="mt-4 w-full rounded-xl border border-[#F47745]/30 py-2 text-xs font-semibold text-[#E66E3C] transition hover:bg-[#FFF3ED]"
            >
              Réinitialiser les filtres
            </button>
          </aside>

          <section>
            <p className="mb-4 text-xs text-[#71809A]">
              <span className="font-bold text-[#172747]">
                {filteredProfessionals.length}
              </span>{' '}
              professionnel{filteredProfessionals.length > 1 ? 's' : ''} trouvé
              {filteredProfessionals.length > 1 ? 's' : ''}
            </p>

            <div className="space-y-2.5">
              {filteredProfessionals.map((professional) => (
                <article
                  key={professional.id}
                  className="flex min-h-[82px] items-center justify-between gap-3 rounded-2xl border border-[#E8EBF1] bg-white px-3 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F47745]/40 hover:shadow-md sm:px-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102044] text-[11px] font-extrabold text-[#F47745] shadow-sm">
                      {professional.initials}
                    </div>

                    <div className="min-w-0">
                      <h2 className="truncate text-xs font-bold text-[#142342]">
                        {professional.name}
                      </h2>

                      <p className="mt-1 text-[10px] text-[#71809A]">
                        {professional.job} · {professional.city} ·{' '}
                        {professional.experience} ans d'expérience
                      </p>

                      <span
                        className={`mt-1.5 inline-flex rounded-full px-2.5 py-1 text-[9px] font-semibold ${
                          professional.available
                            ? 'bg-[#E1F5E9] text-[#25804C]'
                            : 'bg-[#EEF0F4] text-[#7B8495]'
                        }`}
                      >
                        {professional.available
                          ? '● Se dit disponible'
                          : '● Se dit indisponible'}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-full bg-[#F4F5F7] px-2.5 py-2 text-[10px] font-bold text-[#26334E]">
                      dès {professional.price.toLocaleString('fr-FR')} DA
                    </span>

                    <Link
                      to={`/professionnel/${professional.id}`}
                      aria-label={`Voir le profil de ${professional.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F7] text-lg font-bold text-[#26334E] transition hover:bg-[#F47745] hover:text-white"
                    >
                      ›
                    </Link>
                  </div>
                </article>
              ))}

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
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Search
