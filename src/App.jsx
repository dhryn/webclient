// import { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Pelanggan from './pages/pelanggan';
import Barang from './pages/barang';
import Penjualan from './pages/penjualan';
import ItemPenjualan from './pages/itempenjualan';
import Transaksi from './pages/transaksi';

function NavBar() {
  const location = useLocation();

  const navLinks = [
    { path: '/pelanggan', label: 'Pelanggan' },
    { path: '/barang', label: 'Barang' },
    { path: '/penjualan', label: 'Penjualan' },
    { path: '/item-penjualan', label: 'Item Penjualan' },
    { path: '/transaksi', label: 'Transaksi' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              📊 Sistem Penjualan
            </h1>
          </div>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex text-white items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-blue-700 text-white shadow-lg'
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex flex-wrap text-white justify-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-blue-700 text-white shadow-lg'
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Pelanggan />} />
        <Route path="/pelanggan" element={<Pelanggan />} />
        <Route path="/barang" element={<Barang />} />
        <Route path="/penjualan" element={<Penjualan />} />
        <Route path="/item-penjualan" element={<ItemPenjualan />} />
        <Route path="/transaksi" element={<Transaksi />} />
      </Routes>
    </Router>
  );
}