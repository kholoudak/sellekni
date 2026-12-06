
import { Routes, Route } from 'react-router-dom'
import Home from './pages/public/Home'
import Search from './pages/public/Search'
import Professional from './pages/public/Professional'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recherche" element={<Search />} />
      <Route path="/professionnel/:id" element={<Professional />} />
    </Routes>
  )
}

export default App
