import { Routes, Route } from 'react-router-dom'

import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProductPage from './pages/ProductPage'

function App() {

  return (
    <Routes>

      <Route element={<Layout />}>

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/chi-siamo"
          element={<AboutPage />}
        />

        <Route
          path="/prodotti"
          element={<ProductPage />}
        />

      </Route>

    </Routes>
  )
}

export default App