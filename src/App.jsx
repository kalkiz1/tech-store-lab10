import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import CartPage from './pages/CartPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return <Routes><Route element={<Layout />}><Route index element={<h1>Каталог электроники</h1>} /><Route path="cart" element={<CartPage />} /><Route path="*" element={<NotFoundPage />} /></Route></Routes>;
}
