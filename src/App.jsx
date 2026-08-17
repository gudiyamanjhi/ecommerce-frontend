import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './features/Login'
import Signup from './features/Signup'
import Home from './pages/Home'
import CategoryPage from './pages/CategoryPage'
import ProductDetails from './pages/ProductDetails'
import CartPage from './pages/Cart'
import ProtectedRoute from "./features/ProtectedRoute"
import Products from './pages/Products'
import CategoriesPage from './pages/CategoriesPage'
import Payment from './components/Payment'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          
            <Route path='/ShopSphere' element={<Home />} />
            <Route
              path="/category/:slug"
              element={<CategoryPage />}
            />
            <Route
              path="/product/:id"
              element={<ProductDetails />}
            />
            <Route
              path="/cart"
              element={<CartPage />}
            />

            <Route path="/products" element={<Products />} />
            <Route path="/categoriesPage" element={<CategoriesPage/>}/>
            <Route path="/payment" element={<Payment/>}/>
          
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App