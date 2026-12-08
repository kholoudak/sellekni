
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function ProLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
      navigate("/pro/fiche");
    console.log("Email :", email);
    console.log("Mot de passe :", password);

    // La connexion sera reliée au backend plus tard.
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* Contenu principal */}
      <main className="w-full max-w-[1200px] mx-auto px-6 sm:px-[52px] pt-7 pb-9 flex-1">

        {/* Petit trait orange */}
        <div className="w-5 h-[3px] rounded-full bg-[#FB8744] mb-2"></div>

        {/* Titre */}
        <h1 className="text-[20px] font-bold text-[#0B1B3C] tracking-tight">
          Espace professionnel
        </h1>

        <p className="text-[9px] text-[#56627F] mt-2 mb-2">
          Connectez-vous pour gérer votre fiche.
        </p>

        {/* Formulaire de connexion */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[210px] border border-[#E1E6F2] rounded-[14px] p-[11px]"
        >

          {/* Email */}
          <div className="mb-3">
            <label
              htmlFor="email"
              className="block text-[8px] text-[#56627F] mb-1"
            >
              E-mail
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-[25px] px-2 border border-[#E1E6F2] rounded-[8px] outline-none text-[10px] text-[#0B1B3C] focus:border-[#FB8744]"
            />
          </div>

          {/* Mot de passe */}
          <div className="mb-2">
            <label
              htmlFor="password"
              className="block text-[8px] text-[#56627F] mb-1"
            >
              Mot de passe (6 caractères minimum)
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full h-[25px] px-2 border border-[#E1E6F2] rounded-[8px] outline-none text-[10px] text-[#0B1B3C] focus:border-[#FB8744]"
            />
          </div>

          {/* Bouton connexion */}
          
<button
  type="submit"
  className="bg-[#FB8744] hover:bg-[#ed7534] text-[#0B1B3C] font-bold text-[9px] px-4 h-[25px] rounded-full transition-all duration-200 ease-in-out hover:scale-105 hover:shadow-md active:scale-95"
>
  Se connecter
</button>


          {/* Inscription */}
          <div className="mt-2">
            <Link
              to="/pro/inscription"
              className="inline-block border border-[#E1E6F2] rounded-full px-3 py-[5px] text-[8px] font-semibold text-[#0B1B3C] hover:bg-[#F4F5F8] transition-colors"
            >
              Pas encore de compte ? Inscription
            </Link>
          </div>

        </form>
      </main>

     

    </div>
  );
}

export default ProLogin;
