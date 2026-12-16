
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import StepCard from '../../components/common/StepCard'
import directoryApi from '../../services/directoryApi'
import heroMap from '../../assets/hero-map.png'

// Icônes des métiers
function CategoryIcon({ type }) {
  const common = {
    viewBox: '0 0 48 48',
    width: 44,
    height: 44,
    fill: 'none',
    stroke: '#0D1B3A',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  switch (type) {
    case 'plomberie':
      return (
        <svg {...common}>
          <path d="M12 9v10h18a5 5 0 0 1 5 5v2" />
          <path d="M12 15h13" />
          <path d="M30 19h5" />
          <path d="M30 31c-3 4-4 6-4 8a4 4 0 0 0 8 0c0-2-1-4-4-8Z" fill="#FF8248" />
        </svg>
      )

    case 'electricite':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="11" />
          <path d="m26 15-7 11h6l-3 8 9-13h-6l1-6Z" fill="#FF8248" />
        </svg>
      )

    case 'mecanique':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="7" />
          <circle cx="24" cy="24" r="3" fill="#FF8248" />
          <path d="M24 7v5M24 36v5M7 24h5M36 24h5" />
          <path d="m12 12 4 4m16 16 4 4m0-24-4 4m-16 16-4 4" />
        </svg>
      )

    case 'serrurerie':
      return (
        <svg {...common}>
          <circle cx="16" cy="24" r="5" />
          <circle cx="16" cy="24" r="2" fill="#FF8248" />
          <path d="M21 24h13v4m-5-4v3" />
        </svg>
      )

    case 'chauffage':
      return (
        <svg {...common}>
          <rect x="15" y="9" width="6" height="20" rx="3" />
          <path d="M18 11v16M23 14h5m-5 5h5m-5 5h5" />
          <circle cx="18" cy="31" r="4" fill="#FF8248" />
        </svg>
      )

    case 'reparations':
      return (
        <svg {...common}>
          <path d="m13 37 13-13" />
          <path d="m24 9 12 12-5 5L19 14l5-5Z" fill="#FF8248" />
          <path d="m19 14 12 12" />
        </svg>
      )

    default:
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="13" />
          <path d="M24 16v16M16 24h16" />
          <circle cx="24" cy="24" r="3" fill="#FF8248" />
        </svg>
      )
  }
}

// Normaliser les noms
function normalizeName(name) {
  return String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

// Associer le nom backend à son icône
function getCategoryType(name) {
  const value = normalizeName(name)

  if (value.includes('plomb')) return 'plomberie'
  if (value.includes('electric')) return 'electricite'
  if (value.includes('mecan')) return 'mecanique'
  if (value.includes('serrur')) return 'serrurerie'
  if (value.includes('chauff') || value.includes('clim')) return 'chauffage'
  if (value.includes('repar')) return 'reparations'

  return 'default'
}

// Carte métier
function CategoryCard({ category, wide = false }) {
  return (
    <Link
      to={`/recherche?category=${encodeURIComponent(category.name)}`}
      className={`group flex cursor-pointer rounded-2xl border border-[#E5EAF2] bg-white p-2 transition-all duration-200 ease-in-out hover:-translate-y-1 hover:border-[#FF8248] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8248] focus-visible:ring-offset-2 ${
        wide ? 'flex-row items-center gap-3' : 'flex-col gap-2'
      }`}
    >
      <div
        className={`flex shrink-0 items-center justify-center rounded-xl bg-[#F2F3F5] transition-colors duration-200 group-hover:bg-[#FFF0E8] ${
          wide ? 'h-24 w-[42%]' : 'h-14 w-full'
        }`}
      >
        <div className="transition-transform duration-200 group-hover:scale-110">
          <CategoryIcon type={getCategoryType(category.name)} />
        </div>
      </div>

      <div className="px-1 pb-1">
        <h3 className="text-xs font-bold leading-tight text-[#0D1B3A] underline transition-colors group-hover:text-[#FF8248]">
          {category.name}
        </h3>

        <p className="mt-1 text-[9px] leading-3 text-[#68738A]">
          {category.description ||
            `Trouver un professionnel en ${category.name.toLowerCase()}.`}
        </p>
      </div>
    </Link>
  )
}

function Home() {
  const [categories, setCategories] = useState([])
  const [loadingCategories, setLoadingCategories] = useState(true)
  const [categoryError, setCategoryError] = useState(false)

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await directoryApi.get('/api/directory/categories/')

        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.results || []

        const activeCategories = data.filter(
          (category) => category.is_active === true
        )

        // Ordre souhaité sur la page d'accueil
        const desiredOrder = [
          'plomb',
          'electric',
          'mecan',
          'chauff',
          'serrur',
          'repar',
        ]

        const orderedCategories = [...activeCategories].sort((a, b) => {
          const nameA = normalizeName(a.name)
          const nameB = normalizeName(b.name)

          const indexA = desiredOrder.findIndex((key) =>
            nameA.includes(key)
          )

          const indexB = desiredOrder.findIndex((key) =>
            nameB.includes(key)
          )

          return (indexA === -1 ? 999 : indexA) -
                 (indexB === -1 ? 999 : indexB)
        })

        setCategories(orderedCategories.slice(0, 6))
      } catch (error) {
        console.error('Erreur chargement catégories:', error)
        setCategoryError(true)
      } finally {
        setLoadingCategories(false)
      }
    }

    loadCategories()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* HERO */}
        <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-12 md:grid-cols-2 md:gap-14 md:py-16">
          <div className="order-2 md:order-1">
            <h1 className="max-w-[480px] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0D1B3A] md:text-[42px]">
              Un professionnel de confiance, à un appel
              <span className="relative z-0 mt-1 block w-fit">
                <span className="absolute bottom-0 left-0 -z-10 h-3/5 w-full bg-[#FF8248]" />
                de chez vous.
              </span>
            </h1>

            <p className="mt-5 max-w-[390px] text-sm leading-6 text-[#68738A]">
              Panne, fuite, serrure bloquée : choisissez un métier et une
              ville, puis appelez directement. Sans compte.
            </p>
          </div>

          <div className="order-1 flex justify-center md:order-2">
            <img
              src={heroMap}
              alt="Carte des professionnels Sellekni"
              className="h-auto w-full max-w-[420px] object-contain"
            />
          </div>
        </section>

        {/* COMMENT ÇA MARCHE */}
        <section className="mx-auto max-w-5xl bg-[#0D1B3A] px-6 py-8 md:px-10">
          <div className="mb-4">
            <div className="mb-2 h-[3px] w-7 rounded-full bg-[#FF8248]" />
            <h2 className="text-xl font-bold text-white">
              Comment ça marche
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <StepCard
              number="1"
              title="Choisissez un métier"
              description="Et la ville où vous le recherchez."
            />

            <StepCard
              number="2"
              title="Ouvrez une fiche"
              description="Budget, expérience, description et avis."
            />

            <StepCard
              number="3"
              title="Contactez directement"
              description="Par téléphone ou WhatsApp."
            />
          </div>
        </section>

        {/* CATÉGORIES */}
        <section className="mx-auto max-w-5xl px-6 py-12">
          <div className="mb-2 h-[3px] w-5 rounded-full bg-[#FF8248]" />

          <h2 className="mb-4 text-xl font-extrabold text-[#0D1B3A]">
            Quel métier vous faut-il ?
          </h2>

          {loadingCategories ? (
            <p className="py-6 text-center text-sm text-[#68738A]">
              Chargement des métiers...
            </p>
          ) : categoryError ? (
            <p className="py-6 text-center text-sm text-red-500">
              Impossible de charger les métiers. Réessaie plus tard.
            </p>
          ) : categories.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#68738A]">
              Aucun métier disponible pour le moment.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
              {categories.map((category, index) => {
                // Première et dernière cartes grandes
                const wide = index === 0 || index === 5

                return (
                  <div
                    key={category.id}
                    className={wide ? 'sm:col-span-2' : ''}
                  >
                    <CategoryCard category={category} wide={wide} />
                  </div>
                )
              })}
            </div>
          )}

          {/* ESPACE PROFESSIONNEL */}
          <div className="relative mt-6 flex flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl bg-[#FF8248] px-5 py-5 sm:flex-row sm:items-center">
            <div className="relative z-10">
              <h2 className="text-lg font-extrabold text-[#0D1B3A]">
                Vous êtes professionnel ?
              </h2>
              <p className="mt-1 text-xs text-[#0D1B3A]">
                Créez votre fiche en 2 minutes et soyez trouvé dans votre ville.
              </p>
            </div>

            <Link
              to="/pro"
              className="relative z-10 rounded-full bg-[#0D1B3A] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#172C55]"
            >
              Créer ma fiche
            </Link>

            <div className="absolute -right-8 -top-12 h-40 w-40 rounded-full border-[20px] border-[#E96F36] opacity-50" />
          </div>

          {/* AVERTISSEMENT */}
          <div className="mt-3 rounded-lg border-l-2 border-[#FF8248] bg-[#FFF0E8] px-3 py-3">
            <p className="text-[10px] text-[#0D1B3A]">
              Demandez toujours un devis avant l'intervention.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Home
