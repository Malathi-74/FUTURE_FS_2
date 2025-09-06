import './App.css';
import NavBar from './Components/NavBar/NavBar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import LoginSignup from './Pages/LoginSignup';
import Footer from './Components/Footer/Footer';
import men_banner from './Components/Assets/banner_mens.png';
import women_banner from './Components/Assets/banner_women.png';
import kid_banner from './Components/Assets/banner_kids.png';

function App() {
  return (
    <div>
      <Router>
        <NavBar />

        <Routes>
          {/* Home */}
          <Route path='/' element={<Shop />} />

          {/* Categories */}
          <Route
            path='/mens'
            element={<ShopCategory banner={men_banner} category="men" />}
          />
          <Route
            path='/womens'
            element={<ShopCategory banner={women_banner} category="women" />}
          />
          <Route
            path='/kids'
            element={<ShopCategory banner={kid_banner} category="kid" />}
          />

          {/* Single Product Page */}
          <Route path='/product/:productId' element={<Product />} />

          {/* Cart Page */}
          <Route path='/cart' element={<Cart />} />

          {/* Login / Signup Page */}
          <Route path='/login' element={<LoginSignup />} />
        </Routes>

        {/* Footer should always show */}
        <Footer />
      </Router>
    </div>
  );
}

export default App;