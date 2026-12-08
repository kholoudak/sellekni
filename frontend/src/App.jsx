
import { Routes, Route } from 'react-router-dom'

import Home from './pages/public/Home'
import Search from './pages/public/Search'
import Professional from './pages/public/Professional'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'

function App() {
  return (
    <Routes>
      {/* Pages publiques */}
      <Route path="/" element={<Home />} />
      <Route path="/recherche" element={<Search />} />
      <Route path="/professionnel/:id" element={<Professional />} />

      {/* Espace administrateur */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
    </Routes>
  )
}

export default App
