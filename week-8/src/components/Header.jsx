import React from 'react'
import  {NavLink} from 'react-router'
function Header() {
  return (
    <div className='flex justify-between items-center px-4 py-2 bg-neutral-500'>
    <img width="50px" className='rounded-[50%]' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV_sIfls9_5tJwjfXi-kknOqkSe10H0OtmOQ&s" alt="" />
    <nav className='bg-neutral-500'><ul className='flex gap-7 text-amber-50 text-2xl'>
        <li>
            <NavLink to="" className={({isActive})=>isActive?"text-blue-300":""} >Home</NavLink>
        </li>
        <li>
            <NavLink to="products" className={({isActive})=>isActive?"text-blue-300 ":""}>ProductList</NavLink>
        </li>
        <li>
            <NavLink to="contact" className={({isActive})=>isActive?"text-blue-300 ":""}>ContactUs</NavLink>
        </li>
    </ul></nav>
    </div>
  )
}

export default Header