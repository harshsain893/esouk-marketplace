import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='main'>
        <div className='img'>
                  <img src="/public/Design_a_modern_and_minimal_logo_for_a_company_named__E-Souk___an_online_marketplace_platform_for_buying_and_selling_products._The_logo_should_represent_digital_commerce__trust__and_connectivity._Use_.png" alt="" />
        </div>
      <div className='pages'>
        <Link to="/"><a href="#">Home</a></Link>
       <Link to="/categories"><a href="#">Categories</a></Link>
        <Link to="/sell"><a href="#">sell</a></Link>
          <Link to="/buy"><a href="#">buy</a></Link>
      </div>
      <div className='search'>
        <i class="ri-search-line"></i>
        <input type="text" placeholder="Search products..." />
      </div>
         <div className='page1'>
            <Link to="/login"><a href="#">Login</a></Link>
          <Link to="/signup"><a href="#">Signup</a></Link>
         </div>
    </div>
  )
}

export default Navbar
