import { useEffect, useState } from "react";
import api from "../services/api";

export default function Transaksi() {
  const [pelanggans, setPelanggans] = useState([]);
  const [barangs, setBarangs] = useState([]);
  const [idPelanggan, setIdPelanggan] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [items, setItems] = useState([]);
  const [selectedBarang, setSelectedBarang] = useState("");
  const [qty, setQty] = useState(1);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setTanggal(today);
    
    fetchData();
  }, []);

  const fetchData = async () => {
    const pelRes = await api.get("/pelanggans");
    const barRes = await api.get("/barangs");
    setPelanggans(pelRes.data.data);
    setBarangs(barRes.data.data);
  };

  const handleAddItem = () => {
    if (!selectedBarang || qty <= 0) return alert("Isi barang dan jumlah dengan benar");

    const barang = barangs.find((b) => b.kode === selectedBarang);

    const existing = items.find((item) => item.kode_barang === selectedBarang);
    if (existing) {
      setItems(
        items.map((item) =>
          item.kode_barang === selectedBarang
            ? { ...item, qty: item.qty + parseInt(qty) }
            : item
        )
      );
    } else {
      setItems([
        ...items,
        {
          kode_barang: barang.kode,
          nama_barang: barang.nama,
          harga: barang.harga,
          qty: parseInt(qty),
        },
      ]);
    }

    setSelectedBarang("");
    setQty(1);
  };

  const handleDeleteItem = (kode_barang) => {
    setItems(items.filter((item) => item.kode_barang !== kode_barang));
  };

  const handleSubmit = async () => {
    if (!idPelanggan || !tanggal || items.length === 0)
      return alert("Lengkapi semua data transaksi");

    const subtotal = items.reduce((acc, cur) => acc + cur.harga * cur.qty, 0);

    try {
      const penjualanRes = await api.post("/penjualans", {
        id_pelanggan: idPelanggan,
        tanggal,
        subtotal,
      });

      const idNota = penjualanRes.data.data.id_nota;

      for (const item of items) {
        await api.post("/item_penjualans", {
          id_nota: idNota,
          kode_barang: item.kode_barang,
          qty: item.qty,
        });
      }

      alert("Transaksi berhasil disimpan ✅");
      setIdPelanggan("");
      setTanggal("");
      setItems([]);
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan transaksi ❌");
    }
  };

  const subtotal = items.reduce((acc, cur) => acc + cur.harga * cur.qty, 0);

  return (
    <div className={`w-full min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950'} py-4 sm:py-8 px-2 sm:px-4`}>
      <div className="max-w-7xl mx-auto">
        <div className={`rounded-lg shadow-2xl p-4 sm:p-8 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          {/* Header with Dark Mode Toggle */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 sm:mb-8 gap-4">
            <h1 className={`text-2xl sm:text-3xl font-bold ${darkMode ? 'text-white' : 'text-blue-950'}`}>
              Halaman Transaksi
            </h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                darkMode 
                  ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300' 
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>

          {/* Form Pelanggan dan Tanggal */}
          <div className={`mb-6 sm:mb-8 p-4 sm:p-6 rounded-lg transition-colors duration-300 ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
            <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-blue-900'}`}>
              Data Transaksi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-blue-900'}`}>
                  Nama Pelanggan
                </label>
                <select
                  value={idPelanggan}
                  onChange={(e) => setIdPelanggan(e.target.value)}
                  className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none transition ${
                    darkMode 
                      ? 'bg-gray-600 border-gray-500 text-white focus:border-blue-400' 
                      : 'bg-white border-blue-200 text-gray-900 focus:border-blue-500'
                  }`}
                >
                  <option value="">-- Pilih Pelanggan --</option>
                  {pelanggans.map((p) => (
                    <option key={p.id_pelanggan} value={p.id_pelanggan}>
                      {p.nama}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-blue-900'}`}>
                  Tanggal
                </label>
                <input
                  type="date"
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none transition ${
                    darkMode 
                      ? 'bg-gray-600 border-gray-500 text-white focus:border-blue-400' 
                      : 'bg-white border-blue-200 text-gray-900 focus:border-blue-500'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Form Tambah Barang */}
          <div className={`mb-6 sm:mb-8 p-4 sm:p-6 rounded-lg transition-colors duration-300 ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
            <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-blue-900'}`}>
              Tambah Barang
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div className="sm:col-span-2">
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-blue-900'}`}>
                  Pilih Barang
                </label>
                <select
                  value={selectedBarang}
                  onChange={(e) => setSelectedBarang(e.target.value)}
                  className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none transition ${
                    darkMode 
                      ? 'bg-gray-600 border-gray-500 text-white focus:border-blue-400' 
                      : 'bg-white border-blue-200 text-gray-900 focus:border-blue-500'
                  }`}
                >
                  <option value="">-- Pilih Barang --</option>
                  {barangs.map((b) => (
                    <option key={b.kode} value={b.kode}>
                      {b.nama} (Rp {b.harga.toLocaleString("id-ID")})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-blue-900'}`}>
                  Quantity
                </label>
                <input
                  type="number"
                  value={qty}
                  min="1"
                  onChange={(e) => setQty(e.target.value)}
                  className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none transition ${
                    darkMode 
                      ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400 focus:border-blue-400' 
                      : 'bg-white border-blue-200 text-gray-900 focus:border-blue-500'
                  }`}
                />
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={handleAddItem}
                disabled={!selectedBarang || qty <= 0}
                className={`px-6 sm:px-8 py-2 sm:py-3 font-semibold rounded-lg transition shadow-lg hover:shadow-xl disabled:cursor-not-allowed ${
                  darkMode
                    ? 'bg-green-600 text-white hover:bg-green-500 disabled:bg-gray-600'
                    : 'bg-green-700 text-white hover:bg-green-600 disabled:bg-gray-400'
                }`}
              >
                + Tambah ke Keranjang
              </button>
            </div>
          </div>

          {/* Tabel Keranjang */}
          <div className="mb-6">
            <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-blue-950'}`}>
              Keranjang Belanja
            </h2>
            <div className="overflow-x-auto rounded-lg">
              <table className={`w-full border-collapse ${darkMode ? 'bg-gray-700' : 'bg-white'}`}>
                <thead>
                  <tr className={darkMode ? 'bg-gray-900 text-white' : 'bg-blue-900 text-white'}>
                    <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Nama Barang</th>
                    <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Harga</th>
                    <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Qty</th>
                    <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Total</th>
                    <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {items.length === 0 ? (
                    <tr>
                      <td colSpan="5" className={`border-2 px-4 py-8 text-center ${darkMode ? 'border-gray-600 text-gray-400' : 'border-blue-200 text-gray-500'}`}>
                        Keranjang masih kosong
                      </td>
                    </tr>
                  ) : (
                    items.map((item) => (
                      <tr key={item.kode_barang} className={`transition ${darkMode ? 'hover:bg-gray-600' : 'hover:bg-blue-50'}`}>
                        <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                          {item.nama_barang}
                        </td>
                        <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                          Rp {item.harga.toLocaleString("id-ID")}
                        </td>
                        <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                          {item.qty}
                        </td>
                        <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                          Rp {(item.harga * item.qty).toLocaleString("id-ID")}
                        </td>
                        <td className={`border-2 px-2 sm:px-4 py-3 text-center ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                          <button
                            onClick={() => handleDeleteItem(item.kode_barang)}
                            className="px-3 py-1.5 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition"
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Subtotal dan Tombol Simpan */}
          <div className={`p-4 sm:p-6 rounded-lg transition-colors duration-300 ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h3 className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-950'}`}>
                  Subtotal: <span className={darkMode ? 'text-green-400' : 'text-green-700'}>
                    Rp {subtotal.toLocaleString("id-ID")}
                  </span>
                </h3>
              </div>
              <button
                onClick={handleSubmit}
                disabled={!idPelanggan || !tanggal || items.length === 0}
                className={`px-6 sm:px-8 py-2 sm:py-3 font-semibold rounded-lg transition shadow-lg hover:shadow-xl disabled:cursor-not-allowed ${
                  darkMode
                    ? 'bg-blue-600 text-white hover:bg-blue-500 disabled:bg-gray-600'
                    : 'bg-blue-900 text-white hover:bg-blue-800 disabled:bg-gray-400'
                }`}
              >
                💾 Simpan Transaksi
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}