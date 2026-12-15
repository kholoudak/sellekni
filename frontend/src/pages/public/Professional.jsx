
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import directoryApi from '../../services/directoryApi'
import './Professional.css'

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('')
}

function Professional() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [professional, setProfessional] = useState(null)
  const [categoryName, setCategoryName] = useState('Métier non renseigné')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [rating, setRating] = useState('5')
  const [reviewText, setReviewText] = useState('')
  const [reviews, setReviews] = useState([])
  const [reviewsLoading, setReviewsLoading] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [reviewError, setReviewError] = useState('')
  const [reviewSuccess, setReviewSuccess] = useState('')

  // Charger les informations du professionnel
  useEffect(() => {
    const loadProfessional = async () => {
      setLoading(true)
      setError('')
      setProfessional(null)

      try {
        const [professionalResponse, categoriesResponse] =
          await Promise.all([
            directoryApi.get(`/api/directory/professionals/${id}/`),
            directoryApi.get('/api/directory/categories/'),
          ])

        const data = professionalResponse.data
        const categoriesData = categoriesResponse.data

        const categories = Array.isArray(categoriesData)
          ? categoriesData
          : categoriesData.results || []

        const category = categories.find(
          (item) => item.id === data.category_id
        )

        setProfessional(data)
        setCategoryName(category?.name || 'Métier non renseigné')
      } catch (err) {
        console.error('Erreur chargement professionnel :', err)

        if (err.response?.status === 404) {
          setError(
            "Ce professionnel est introuvable ou n'est plus disponible."
          )
        } else {
          setError(
            'Impossible de charger cette fiche. Vérifiez votre connexion.'
          )
        }
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      loadProfessional()
    }
  }, [id])

  // Charger les avis depuis le backend
  const loadReviews = async () => {
    setReviewsLoading(true)

    try {
      const response = await directoryApi.get(
        `/api/directory/professionals/${id}/reviews/`
      )

      const data = response.data
      setReviews(Array.isArray(data) ? data : data.results || [])
      setReviewError('')
    } catch (err) {
      console.error('Erreur chargement des avis :', err)
      setReviewError('Impossible de charger les avis.')
    } finally {
      setReviewsLoading(false)
    }
  }

  useEffect(() => {
    if (id) {
      loadReviews()
    }
  }, [id])

  // Publier un avis dans PostgreSQL
  const publishReview = async (event) => {
    event.preventDefault()

    setReviewError('')
    setReviewSuccess('')

    if (!reviewText.trim()) {
      setReviewError('Veuillez écrire un commentaire.')
      return
    }

    setPublishing(true)

    try {
      await directoryApi.post(
        `/api/directory/professionals/${id}/reviews/`,
        {
          rating: Number(rating),
          comment: reviewText.trim(),
        }
      )

      setReviewText('')
      setRating('5')
      setReviewSuccess('Votre avis a été publié avec succès !')

      await loadReviews()
    } catch (err) {
      console.error('Erreur publication avis :', err)

      if (err.response?.status === 401) {
        setReviewError('Vous devez vous connecter pour publier un avis.')
      } else if (err.response?.status === 403) {
        setReviewError(
          'Seuls les clients peuvent publier un avis.'
        )
      } else if (err.response?.data) {
        const data = err.response.data
        const message =
          data.detail ||
          data.comment?.[0] ||
          data.rating?.[0] ||
          "Impossible de publier votre avis."

        setReviewError(message)
      } else {
        setReviewError(
          'Erreur de connexion au serveur. Réessayez.'
        )
      }
    } finally {
      setPublishing(false)
    }
  }

  const formatPhone = (phone) => {
    if (!phone) return 'Non renseigné'

    const digits = String(phone).replace(/\D/g, '')

    return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim()
  }

  const getWhatsappPhone = (phone) => {
    if (!phone) return ''

    let digits = String(phone).replace(/\D/g, '')

    if (digits.startsWith('0')) {
      digits = `213${digits.slice(1)}`
    } else if (!digits.startsWith('213')) {
      digits = `213${digits}`
    }

    return digits
  }

  if (loading) {
    return (
      <div className="professional-page">
        <Navbar />
        <div className="profile-not-found">
          <h2>Chargement de la fiche professionnelle...</h2>
        </div>
        <Footer />
      </div>
    )
  }

  if (error || !professional) {
    return (
      <div className="professional-page">
        <Navbar />
        <div className="profile-not-found">
          <h2>{error || 'Professionnel introuvable'}</h2>
          <button onClick={() => navigate('/recherche')}>
            Retour à la recherche
          </button>
        </div>
        <Footer />
      </div>
    )
  }

  const phone = professional.phone || ''
  const whatsappPhone = getWhatsappPhone(phone)

  return (
    <div className="professional-page">
      <Navbar />

      <main className="profile-container">
        <section className="profile-card">

          <div className="profile-header">
            <div className="profile-avatar">
              {getInitials(professional.full_name)}
            </div>

            <div className="profile-heading">
              <div className="profile-name-line">
                <h1>{professional.full_name}</h1>

                <span
                  className={`availability-badge ${
                    !professional.availability ? 'unavailable-badge' : ''
                  }`}
                >
                  <span className="availability-dot"></span>
                  {professional.availability
                    ? 'Se dit disponible'
                    : 'Se dit indisponible'}
                </span>
              </div>

              <p className="profile-description">
                {professional.description ||
                  'Aucune présentation renseignée.'}
              </p>
            </div>

            <button
              className="close-profile"
              onClick={() => navigate('/recherche')}
              aria-label="Fermer le profil"
            >
              ×
            </button>
          </div>

          <section className="profile-info">
            <div className="info-row">
              <span>Métier</span>
              <strong>{categoryName}</strong>
            </div>

            <div className="info-row">
              <span>Ville</span>
              <strong>{professional.city || 'Non renseignée'}</strong>
            </div>

            <div className="info-row">
              <span>Budget minimum</span>
              <strong>
                {professional.budget_min != null
                  ? `${Number(professional.budget_min).toLocaleString('fr-FR')} DA`
                  : 'Non renseigné'}
              </strong>
            </div>

            <div className="info-row">
              <span>Budget maximum</span>
              <strong>
                {professional.budget_max != null
                  ? `${Number(professional.budget_max).toLocaleString('fr-FR')} DA`
                  : 'Non renseigné'}
              </strong>
            </div>

            <div className="info-row">
              <span>Expérience</span>
              <strong>
                {professional.experience_years ?? 0} ans
              </strong>
            </div>

            <div className="info-row">
              <span>Téléphone</span>
              <strong>{formatPhone(phone)}</strong>
            </div>
          </section>

          <div className="contact-buttons">
            {phone ? (
              <>
                <a
                  href={`tel:${phone}`}
                  className="contact-call"
                >
                  <span>☎</span> Appeler
                </a>

                <a
                  href={`https://wa.me/${whatsappPhone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-whatsapp"
                >
                  <span>☘</span> WhatsApp
                </a>
              </>
            ) : (
              <p>
                Ce professionnel n'a pas renseigné de numéro de téléphone.
              </p>
            )}
          </div>

          {/* AVIS */}
          <section className="reviews-section">
            <h2>Avis</h2>

            {reviewsLoading ? (
              <p>Chargement des avis...</p>
            ) : reviews.length === 0 ? (
              <p className="no-reviews">
                Pas encore d'avis. Soyez le premier.
              </p>
            ) : (
              <div className="reviews-list">
                {reviews.map((review) => (
                  <article className="review-item" key={review.id}>
                    <div className="review-stars">
                      {'★'.repeat(review.rating)}
                      {'☆'.repeat(5 - review.rating)}
                    </div>

                    <p>{review.comment}</p>
                  </article>
                ))}
              </div>
            )}

            {reviewError && (
              <p className="review-error">{reviewError}</p>
            )}
          </section>

          {/* FORMULAIRE DE PUBLICATION */}
          <section className="review-form-card">
            <h2>Laisser un avis</h2>

            <form onSubmit={publishReview}>
              <div className="review-input-row">
                <div className="rating-field">
                  <label htmlFor="rating">Note</label>

                  <select
                    id="rating"
                    value={rating}
                    onChange={(event) => setRating(event.target.value)}
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                  </select>
                </div>

                <div className="review-text-field">
                  <label htmlFor="review">Votre avis</label>

                  <textarea
                    id="review"
                    placeholder="Écrivez votre avis..."
                    value={reviewText}
                    onChange={(event) => setReviewText(event.target.value)}
                    rows="2"
                    required
                  />
                </div>
              </div>

              {reviewError && (
                <p className="review-error">{reviewError}</p>
              )}

              {reviewSuccess && (
                <p className="review-success">{reviewSuccess}</p>
              )}

              <button
                type="submit"
                className="publish-review"
                disabled={publishing}
              >
                {publishing ? 'Publication...' : 'Publier mon avis'}
              </button>
            </form>
          </section>

        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Professional
