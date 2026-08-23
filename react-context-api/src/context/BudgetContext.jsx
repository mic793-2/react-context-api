import { createContext, useState } from 'react'


const BudgetContext = createContext()


function BudgetProvider({ children }) {

  // BONUS:
  // null significa che non è stato impostato
  // nessun prezzo massimo
  const [maxPrice, setMaxPrice] = useState(null)


  return (
    <BudgetContext.Provider
      value={{
        maxPrice,
        setMaxPrice
      }}
    >

      {children}

    </BudgetContext.Provider>
  )
}


export { BudgetContext, BudgetProvider }