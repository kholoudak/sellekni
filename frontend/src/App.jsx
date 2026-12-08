import { Routes, Route } from 'react-router-dom'

import ProLogin from './pages/professional/ProLogin'
import ProRegister from './pages/professional/ProRegister'
import ProProfile from './pages/professional/ProProfile'
function App() {
  return (
    <Routes>
      <Route path="/pro" element={<ProLogin />} />
      <Route path="/pro/inscription" element={<ProRegister />} />
      <Route path="/pro/fiche" element={<ProProfile />} />
    </Routes>
  )
}

export default App