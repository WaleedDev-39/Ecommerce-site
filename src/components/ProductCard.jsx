import { Link } from 'react-router-dom'
import React from 'react'
import product from './ProductGrid'

function ProductCard({product}) {

  return <Link to={`/product/${product.id}`}>
    <div className='shadow-lg rounded-md cursor-pointer'>
        <img src={product.image} alt={product.title} className='p-4'/>
        <div className='bg-gray-200 p-4 '>
            <h2 className='font-semibold text-lg '>
                {product.title.substring(0,25) + '...'}
            </h2>
            <p className='font-light text-sm text-zinc-500 border-b-2 pb-4'>
                {product.desc.substring(0,75) + '...'}
            </p>
            <div className='font-normal flex justify-between items-center pt-4'>
                <p className='font-bold text-[22px]'>${product.price}</p>
                <p>View Details</p>
            </div>
        </div>
        
    </div>
  </Link>
}

export default ProductCard