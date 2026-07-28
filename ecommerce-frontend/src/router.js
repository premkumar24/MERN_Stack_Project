import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './Pages/Register'
import Login from './Pages/Login';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import Order from './Pages/order';
import AddProduct from './Pages/AddProduct';
import Chat from './Pages/Chat';
import Home from './Pages/Home';
import ProtectedRoute from './ProtectedRoute';
import { AuthProvider } from './context/authContext';
function AppRouter() {
  return (
    // <Router>
    <AuthProvider>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route element={<ProtectedRoute/>}>
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<Order />} />
          <Route path="/admin" element={<AddProduct />} />
          <Route path="/chat" element={<Chat />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
  // </Router>

}

export default AppRouter;
