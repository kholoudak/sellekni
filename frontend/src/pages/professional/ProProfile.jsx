
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import profileApi from "../../services/profileApi";
import directoryApi from "../../services/directoryApi";

const wilayas = [
  "01 - Adrar",
  "02 - Chlef",
  "03 - Laghouat",
  "04 - Oum El Bouaghi",
  "05 - Batna",
  "06 - Béjaïa",
  "07 - Biskra",
  "08 - Béchar",
  "09 - Blida",
  "10 - Bouira",
  "11 - Tamanrasset",
  "12 - Tébessa",
  "13 - Tlemcen",
  "14 - Tiaret",
  "15 - Tizi Ouzou",
  "16 - Alger",
  "17 - Djelfa",
  "18 - Jijel",
  "19 - Sétif",
  "20 - Saïda",
  "21 - Skikda",
  "22 - Sidi Bel Abbès",
  "23 - Annaba",
  "24 - Guelma",
  "25 - Constantine",
  "26 - Médéa",
  "27 - Mostaganem",
  "28 - M'Sila",
  "29 - Mascara",
  "30 - Ouargla",
  "31 - Oran",
  "32 - El Bayadh",
  "33 - Illizi",
  "34 - Bordj Bou Arréridj",
  "35 - Boumerdès",
  "36 - El Tarf",
  "37 - Tindouf",
  "38 - Tissemsilt",
  "39 - El Oued",
  "40 - Khenchela",
  "41 - Souk Ahras",
  "42 - Tipaza",
  "43 - Mila",
  "44 - Aïn Defla",
  "45 - Naâma",
  "46 - Aïn Témouchent",
  "47 - Ghardaïa",
  "48 - Relizane",
  "49 - Timimoun",
  "50 - Bordj Badji Mokhtar",
  "51 - Ouled Djellal",
  "52 - Béni Abbès",
  "53 - In Salah",
  "54 - In Guezzam",
  "55 - Touggourt",
  "56 - Djanet",
  "57 - El M'Ghair",
  "58 - El Meniaa",
  "59 - Aflou",
  "60 - Barika",
  "61 - El Kantara",
  "62 - Bir El Ater",
  "63 - El Aricha",
  "64 - Ksar Chellala",
  "65 - Aïn Ouessara",
  "66 - Messaad",
  "67 - Ksar El Boukhari",
  "68 - Bou Saâda",
  "69 - El Abiodh Sidi Cheikh"
];

function ProProfile() {
  const navigate = useNavigate();

  const [showSuccess, setShowSuccess] = useState(false);
  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    nom: "",
    metier: "",
    ville: "",
    budgetMin: "",
    budgetMax: "",
    experience: "",
    telephone: "",
    presentation: "",
    disponible: false,
  });

  // Récupérer les catégories depuis Directory
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await directoryApi.get(
          "/api/directory/categories/"
        );

        setCategories(
          response.data.filter((category) => category.is_active)
        );
      } catch (error) {
        console.error("Erreur récupération catégories :", error);
        alert("Impossible de récupérer les métiers.");
      }
    };

    fetchCategories();
  }, []);

  // Gérer les changements dans les champs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Envoyer la fiche au backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(form.budgetMax) < Number(form.budgetMin)) {
      alert("Le budget maximum doit être supérieur au budget minimum.");
      return;
    }

    // Retrouver l'UUID de la catégorie sélectionnée
    const selectedCategory = categories.find(
      (category) => category.name === form.metier
    );

    if (!selectedCategory) {
      alert("Veuillez choisir un métier valide.");
      return;
    }

    const profileData = {
      full_name: form.nom.trim(),
      category_id: selectedCategory.id,
      city: form.ville,
      budget_min: Number(form.budgetMin),
      budget_max: Number(form.budgetMax),
      experience_years: Number(form.experience),
      phone: form.telephone,
      description: form.presentation,
      availability: form.disponible,
    };

    try {
      await profileApi.post(
        "/api/professionals/",
        profileData
      );

      setShowSuccess(true);

    } catch (error) {
      console.error("Erreur création fiche :", error);

      const data = error.response?.data;

      const message =
        data?.detail ||
        data?.non_field_errors?.[0] ||
        Object.entries(data || {})
          .map(([field, errors]) =>
            `${field}: ${Array.isArray(errors) ? errors.join(", ") : errors}`
          )
          .join("\n") ||
        "Erreur lors de l'enregistrement de votre fiche.";

      alert(message);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-[900px] mx-auto px-6 py-8">

        {/* En-tête */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <div className="w-5 h-[3px] bg-[#FB8744] rounded-full mb-2"></div>

            <h1 className="text-2xl font-bold text-[#0B1B3C]">
              Espace professionnel
            </h1>
          </div>

          <button
            type="button"
            onClick={() => navigate("/pro")}
            className="text-sm font-semibold text-[#0B1B3C] border border-[#E1E6F2] rounded-full px-4 py-2 hover:bg-gray-100"
          >
            Se déconnecter
          </button>
        </div>

        <p className="text-sm text-[#56627F] mb-6">
          Renseignez votre fiche. Elle sera visible après validation par l’administrateur.
        </p>

        {/* Formulaire */}
        <form
          onSubmit={handleSubmit}
          className="border border-[#E1E6F2] rounded-2xl p-6 space-y-5"
        >

          {/* Nom complet */}
          <div>
            <label className="block text-sm font-semibold text-[#0B1B3C] mb-2">
              Nom complet
            </label>

            <input
              type="text"
              name="nom"
              value={form.nom}
              onChange={handleChange}
              required
              className="w-full border border-[#E1E6F2] rounded-lg p-3 outline-none focus:border-[#FB8744]"
            />
          </div>

          {/* Métier */}
          <div>
            <label className="block text-sm font-semibold text-[#0B1B3C] mb-2">
              Métier
            </label>

            <select
              name="metier"
              value={form.metier}
              onChange={handleChange}
              required
              className="w-full border border-[#E1E6F2] rounded-lg p-3 bg-white outline-none focus:border-[#FB8744]"
            >
              <option value="">Choisir un métier</option>

              {categories.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Wilaya */}
          <div>
            <label className="block mb-2 font-medium text-[#0B1B3C]">
              Wilaya *
            </label>

            <select
              name="ville"
              value={form.ville}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="">Choisir votre wilaya</option>

              {wilayas.map((wilaya) => (
                <option key={wilaya} value={wilaya}>
                  {wilaya}
                </option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#0B1B3C] mb-2">
                Budget minimum (DA)
              </label>

              <input
                type="number"
                name="budgetMin"
                value={form.budgetMin}
                onChange={handleChange}
                min="0"
                required
                className="w-full border border-[#E1E6F2] rounded-lg p-3 outline-none focus:border-[#FB8744]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0B1B3C] mb-2">
                Budget maximum (DA)
              </label>

              <input
                type="number"
                name="budgetMax"
                value={form.budgetMax}
                onChange={handleChange}
                min="0"
                required
                className="w-full border border-[#E1E6F2] rounded-lg p-3 outline-none focus:border-[#FB8744]"
              />
            </div>
          </div>

          {/* Expérience et téléphone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Téléphone */}
            <div>
              <label className="block text-sm font-semibold text-[#0B1B3C] mb-2">
                Téléphone *
              </label>

              <input
                type="tel"
                name="telephone"
                value={form.telephone}
                onChange={handleChange}
                placeholder="0551234567"
                required
                maxLength={10}
                pattern="^(05|06|07)[0-9]{8}$"
                title="Entrez un numéro algérien valide : 10 chiffres commençant par 05, 06 ou 07."
                className="w-full border border-[#E1E6F2] rounded-lg p-3 outline-none focus:border-[#FB8744]"
              />

              <p className="text-sm text-gray-500 mt-1">
                Format : 05, 06 ou 07 suivi de 8 chiffres.
              </p>
            </div>

            {/* Expérience */}
            <div>
              <label className="block text-sm font-semibold text-[#0B1B3C] mb-2">
                Années d'expérience *
              </label>

              <input
                type="number"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                placeholder="Ex : 5"
                min="0"
                required
                className="w-full border border-[#E1E6F2] rounded-lg p-3 outline-none focus:border-[#FB8744]"
              />
            </div>

          </div>

          {/* Présentation */}
          <div>
            <label className="block text-sm font-semibold text-[#0B1B3C] mb-2">
              Présentez-vous en une phrase
            </label>

            <textarea
              name="presentation"
              value={form.presentation}
              onChange={handleChange}
              required
              rows="3"
              className="w-full border border-[#E1E6F2] rounded-lg p-3 outline-none focus:border-[#FB8744]"
            />
          </div>

          {/* Disponibilité */}
          <label className="flex items-center gap-3 text-sm text-[#0B1B3C]">
            <input
              type="checkbox"
              name="disponible"
              checked={form.disponible}
              onChange={handleChange}
              className="accent-[#FB8744] w-4 h-4"
            />

            Je me déclare disponible pour les urgences
          </label>

          {/* Soumission */}
          <button
            type="submit"
            className="bg-[#FB8744] hover:bg-[#ed7534] text-[#0B1B3C] font-bold px-6 py-3 rounded-full transition-all hover:scale-105 hover:shadow-md"
          >
            Soumettre pour validation
          </button>

        </form>
      </main>

      {/* Fenêtre de confirmation */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white w-full max-w-[380px] rounded-2xl p-7 text-center shadow-xl">

            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-green-600 text-3xl">✓</span>
            </div>

            <h2 className="text-xl font-bold text-[#0B1B3C] mb-3">
              Fiche envoyée
            </h2>

            <p className="text-sm text-[#56627F] leading-6 mb-6">
              Merci ! L’administrateur va la vérifier.
              Elle apparaîtra dans la recherche une fois acceptée.
            </p>

            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              className="bg-[#FB8744] hover:bg-[#ed7534] text-[#0B1B3C] font-bold px-6 py-2 rounded-full transition-all hover:scale-105"
            >
              Compris
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

export default ProProfile;
