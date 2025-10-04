import { Home } from 'lucide';
import React from 'react'
import './index.css'
import { BrowserRouter } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from './pages/HomePage.jsx'
import ProductDetail from './pages/ProductDetails.jsx'
import CartPage from './pages/CartPage.jsx';
import Navbar from './components/Navbar.jsx';
import { Provider } from 'react-redux';
import { store } from './App/store'


const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter  >
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>

      </BrowserRouter>
    </Provider>
  );

}

export default App