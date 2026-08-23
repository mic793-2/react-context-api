import { useContext, useEffect, useState } from 'react'

import { BudgetContext } from '../context/BudgetContext'


function ProductPage() {

  const [products, setProducts] = useState([])

  const { maxPrice } = useContext(BudgetContext)


  useEffect(() => {

    fetch('https://fakestoreapi.com/products')
      .then((response) => response.json())
      .then((data) => {

        setProducts(data)

      })

  }, [])


  // BONUS:
  // se maxPrice è null mostriamo tutto,
  // altrimenti filtriamo per prezzo
  const filteredProducts = maxPrice === null
    ? products
    : products.filter((product) => product.price <= maxPrice)


  return (
    <div>

      <h1>Prodotti</h1>


      {maxPrice !== null && (

        <p>
          Prodotti fino a € {maxPrice}
        </p>

      )}


      <div className="products">

        {filteredProducts.map((product) => (

          <div
            className="product-card"
            key={product.id}
          >

            <img
              src={product.image}
              alt={product.title}
            />

            <h2>{product.title}</h2>

            <p>
              {product.description}
            </p>

            <p>
              <strong>Categoria:</strong>{' '}
              {product.category}
            </p>

            <p>
              <strong>Prezzo:</strong>{' '}
              € {product.price}
            </p>

          </div>

        ))}

      </div>

    </div>
  )
}

export default ProductPage