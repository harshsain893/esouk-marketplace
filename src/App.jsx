import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Categories from './pages/Categories'
import Sell from './pages/Sell'
import Buy from './pages/Buy'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
     
      <Navbar />
      
      <Routes>
        <Route path='/' element={<Home />}/>
         <Route path='/categories' element={<Categories />}/>
          <Route path='/sell' element={<Sell />}/>
           <Route path='/buy' element={<Buy />}/>
            <Route path='/login' element={<Login />}/>
             <Route path='/signup' element={<Signup  />}/>
      </Routes>
    </div>
  )
}

export default App
