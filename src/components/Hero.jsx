import React from 'react'

const Hero = () => {
  return (
    <div className='hero'>
       <div className="hero-left">

        <p className="tag">THE WORLD'S MARKETPLACE</p>

        <h1>
          Buy & Sell <span>Everything</span> <br />
          in One Place
        </h1>

        <p className="desc">
          Join thousands of users on the most trusted community marketplace.
          Discover great deals or turn your items into cash today.
        </p>

        <div className="buttons">
          <button className="sell">Start Selling</button>
          <button className="browse">Browse Deals</button>
        </div>

        <div className="trust">
          <p>Trusted by buyers and sellers</p>
        </div>

      </div>

      <div className="hero-right">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
          alt="marketplace"
        />
      </div>

    </div>
  )
}

export default Hero
