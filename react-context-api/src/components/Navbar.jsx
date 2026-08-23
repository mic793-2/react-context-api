import { useContext } from 'react'
import { NavLink } from 'react-router-dom'

import { BudgetContext } from '../context/BudgetContext'


function Navbar() {

  const {
    maxPrice,
    setMaxPrice
  } = useContext(BudgetContext)


  function handleMaxPrice(event) {

    const value = event.target.value

    // Se l'input è vuoto,
    // ripristiniamo null
    if (value === '') {

      setMaxPrice(null)

    } else {

      // Il valore degli input arriva come stringa.
      // Lo trasformiamo in numero.
      setMaxPrice(Number(value))

    }

  }


  return (
    <nav>

      <NavLink to="/">
        Home
      </NavLink>

      <NavLink to="/chi-siamo">
        Chi siamo
      </NavLink>

      <NavLink to="/prodotti">
        Prodotti
      </NavLink>


      {/* BONUS - FILTRO PREZZO */}

      <label>

        Prezzo massimo:

        <input
          type="number"
          value={maxPrice ?? ''}
          onChange={handleMaxPrice}
          placeholder="Es. 30"
        />

      </label>

    </nav>
  )
}

export default Navbar