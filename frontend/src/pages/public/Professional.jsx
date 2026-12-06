
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import './Professional.css'

const professionals = [
  {
    id: 1,
    name: 'Karim Benali',
    initials: 'KB',
    job: 'Plomberie',
    city: 'Alger',
    experience: 12,
    budget: '1 500 – 8 000 DA',
    phone: '0550123456',
    description:
      'Plombier expérimenté, intervient rapidement sur Alger-Centre et la banlieue est.',
    available: true,
  },
]

function Professional() {
  const { id } = useParams()
  const navigate = useNavigate()

  const professional = professionals.find(
    (pro) => pro.id === Number(id)
  )

  const [rating, setRating] = useState('5')
  const [reviewText, setReviewText] = useState('')
  const [reviews, setReviews] = useState([])

  if (!professional) {
    return (
      <div className="professional-page">
        <Navbar />
        <div className="profile-not-found">
          <h2>Professionnel introuvable</h2>
          <button onClick={() => navigate('/recherche')}>
            Retour à la recherche
          </button>
        </div>
        <Footer />
      </div>
    )
  }

  const publishReview = (event) => {
    event.preventDefault()

    if (!reviewText.trim()) return

    const newReview = {
      id: Date.now(),
      rating: Number(rating),
      comment: reviewText.trim(),
    }

    setReviews((previous) => [newReview, ...previous])
    setReviewText('')
    setRating('5')
  }

  return (
    <div className="professional-page">
      <Navbar />

      <main className="profile-container">
        <section className="profile-card">

          {/* En-tête */}
          <div className="profile-header">
            <div className="profile-avatar">
              {professional.initials}
            </div>

            <div className="profile-heading">
              <div className="profile-name-line">
                <h1>{professional.name}</h1>

                {professional.available && (
                  <span className="availability-badge">
                    <span className="availability-dot"></span>
                    Se dit disponible
                  </span>
                )}
              </div>

              <p className="profile-description">
                {professional.description}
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

          {/* Informations */}
          <section className="profile-info">
            <div className="info-row">
              <span>Métier</span>
              <strong>{professional.job}</strong>
            </div>

            <div className="info-row">
              <span>Ville</span>
              <strong>{professional.city}</strong>
            </div>

            <div className="info-row">
              <span>Budget</span>
              <strong>{professional.budget}</strong>
            </div>

            <div className="info-row">
              <span>Expérience</span>
              <strong>{professional.experience} ans</strong>
            </div>

            <div className="info-row">
              <span>Téléphone</span>
              <strong>0550 12 34 56</strong>
            </div>
          </section>

          {/* Contact */}
          <div className="contact-buttons">
            <a
              href="tel:0550123456"
              className="contact-call"
            >
              <span>☎</span> Appeler
            </a>

            <a
              href="https://wa.me/213550123456"
              target="_blank"
              rel="noreferrer"
              className="contact-whatsapp"
            >
              <span>◉</span> WhatsApp
            </a>
          </div>

          {/* Avis */}
          <section className="reviews-section">
            <h2>Avis</h2>

            {reviews.length === 0 ? (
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
          </section>

          {/* Formulaire d'avis */}
          <section className="review-form-card">
            <h2>Laisser un avis</h2>

            <form onSubmit={publishReview}>
              <div className="review-input-row">

                {/* Note */}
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

                {/* Votre avis */}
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

              <button type="submit" className="publish-review">
                Publier mon avis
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
