import React from 'react'
import { useParams } from 'react-router-dom'
import { ProductsList } from './Products';

function ProductDetail() {
  const {id} = useParams();
  const product = ProductsList.find((item) => item.id === Number(id));
  if (!product) {
    <h2>محصولی پیدا نشد!</h2>
  }
  return (
    <div>
      <img src={product.image} alt="" />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
    </div>
  )
}

export default ProductDetail