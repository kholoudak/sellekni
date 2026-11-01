import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <h1 className="text-4xl font-bold text-blue-600">
            Sellekni - Accueil
          </h1>
        }
      />
    </Routes>
  )
}

export default App
