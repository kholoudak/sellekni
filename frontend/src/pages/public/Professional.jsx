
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
    price: 1500,
    phone: '0550123456',
    description: 'Plombier expérimenté, intervient rapidement sur Alger-Centre et la banlieue est.',
    available: true,
  },
  {
    id: 2,
    name: 'Yacine Merabet',
    initials: 'YM',
    job: 'Plomberie',
    city: 'Oran',
    experience: 8,
    price: 1200,
    phone: '0550123457',
    description: 'Plombier spécialisé dans les installations et réparations sanitaires à Oran.',
    available: false,
  },
  {
    id: 3,
    name: 'Samir Haddad',
    initials: 'SH',
    job: 'Électricité',
    city: 'Alger',
    experience: 16,
    price: 2000,
    phone: '0550123458',
    description: 'Électricien expérimenté, spécialisé dans les installations et dépannages électriques.',
    available: true,
  },
  {
    id: 4,
    name: 'Nadia Cherif',
    initials: 'NC',
    job: 'Électricité',
    city: 'Constantine',
    experience: 5,
    price: 1800,
    phone: '0550123459',
    description: 'Électricienne proposant des services d’installation et de réparation à Constantine.',
    available: true,
  },
  {
    id: 5,
    name: 'Amine Boudiaf',
    initials: 'AB',
    job: 'Mécanique',
    city: 'Blida',
    experience: 10,
    price: 2500,
    phone: '0550123460',
    description: 'Mécanicien automobile spécialisé dans l’entretien et la réparation des véhicules.',
    available: true,
  },
  {
    id: 6,
    name: 'Lilia Touati',
    initials: 'LT',
    job: 'Mécanique',
    city: 'Boumerdès',
    experience: 7,
    price: 3000,
    phone: '0550123461',
    description: 'Mécanicienne proposant des prestations d’entretien et de diagnostic automobile.',
    available: false,
  },
  {
    id: 7,
    name: 'Rachid Mansouri',
    initials: 'RM',
    job: 'Serrurerie',
    city: 'Alger',
    experience: 10,
    price: 2800,
    phone: '0550123462',
    description: 'Serrurier spécialisé dans les ouvertures de portes et les changements de serrures.',
    available: true,
  },
  {
    id: 8,
    name: 'Sofiane Kaci',
    initials: 'SK',
    job: 'Serrurerie',
    city: 'Annaba',
    experience: 6,
    price: 1500,
    phone: '0550123463',
    description: 'Serrurier proposant des services de dépannage et d’installation à Annaba.',
    available: true,
  },
  {
    id: 9,
    name: 'Meriem Slimani',
    initials: 'MS',
    job: 'Chauffage & clim',
    city: 'Sétif',
    experience: 11,
    price: 3000,
    phone: '0550123464',
    description: 'Spécialiste en chauffage et climatisation, entretien et dépannage.',
    available: false,
  },
  {
    id: 10,
    name: 'Walid Zerrouki',
    initials: 'WZ',
    job: 'Chauffage & clim',
    city: 'Tizi-Ouzou',
    experience: 13,
    price: 3500,
    phone: '0550123465',
    description: 'Technicien expérimenté en installation et maintenance de chauffage et climatisation.',
    available: true,
  },
  {
    id: 11,
    name: 'Anis Belkacem',
    initials: 'AB',
    job: 'Réparations générales',
    city: 'Béjaïa',
    experience: 9,
    price: 1900,
    phone: '0550123466',
    description: 'Professionnel polyvalent pour différents travaux de réparation et d’entretien.',
    available: true,
  },
  {
    id: 12,
    name: 'Houda Rahmani',
    initials: 'HR',
    job: 'Réparations générales',
    city: 'Blida',
    experience: 5,
    price: 1200,
    phone: '0550123467',
    description: 'Professionnelle polyvalente proposant des prestations de réparation à Blida.',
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

  const formattedPhone = professional.phone.replace(
    /(\d{4})(\d{2})(\d{2})(\d{2})/,
    '$1 $2 $3 $4'
  )

  const whatsappPhone = `213${professional.phone.slice(1)}`

  return (
    <div className="professional-page">
      <Navbar />

      <main className="profile-container">
        <section className="profile-card">

          <div className="profile-header">
            <div className="profile-avatar">
              {professional.initials}
            </div>

            <div className="profile-heading">
              <div className="profile-name-line">
                <h1>{professional.name}</h1>

                <span
                  className={`availability-badge ${
                    !professional.available ? 'unavailable-badge' : ''
                  }`}
                >
                  <span className="availability-dot"></span>
                  {professional.available
                    ? 'Se dit disponible'
                    : 'Se dit indisponible'}
                </span>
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
              <strong>
                {professional.price.toLocaleString('fr-FR')} DA et plus
              </strong>
            </div>

            <div className="info-row">
              <span>Expérience</span>
              <strong>{professional.experience} ans</strong>
            </div>

            <div className="info-row">
              <span>Téléphone</span>
              <strong>{formattedPhone}</strong>
            </div>
          </section>

          <div className="contact-buttons">
            <a
              href={`tel:${professional.phone}`}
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
              <span>◉</span> WhatsApp
            </a>
          </div>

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
