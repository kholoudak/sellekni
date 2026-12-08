
import { Routes, Route } from 'react-router-dom'

import Home from './pages/public/Home'
import Search from './pages/public/Search'
import Professional from './pages/public/Professional'
import ProLogin from './pages/professional/ProLogin'

function App() {
  return (
    <Routes>
      {/* Pages publiques */}
      <Route path="/" element={<Home />} />
      <Route path="/recherche" element={<Search />} />
      <Route path="/professionnel/:id" element={<Professional />} />

      {/* Espace professionnel */}
      <Route path="/pro" element={<ProLogin />} />
    </Routes>
  )
}

export default App
