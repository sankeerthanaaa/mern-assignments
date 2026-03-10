import React from 'react'
import { useLocation } from 'react-router'

function Product() {
    const {state}=useLocation()
  return (
    <div className='flex flex-col sm:flex-row justify-between'>
        <div className='w-2/5 mt-15'>
        <img src={state?.product?.image} className='w-full' alt="" />
        </div>
        <div className='w-3/5 p-4 sm:p-10'>
        <p className='text-2xl mb-10 text-neutral-700'>{state?.product?.title}</p>
        <p className='mb-10'>{state?.product?.description}</p>
        <p className='text-3xl mb-10 text-red-300'>{state?.product?.price}</p>
        <p className='text-2xl mb-10 inline bg-amber-200 rounded-2xl p-2'>{state?.product?.category}</p>
        </div>
    </div>
  )
}

export default Product