import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Penjualan() {
  const [penjualan, setPenjualan] = useState([]);
  const [pelanggans, setPelanggans] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editTanggal, setEditTanggal] = useState("");
  const [editIdPelanggan, setEditIdPelanggan] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    fetchPenjualan();
    fetchPelanggans();
  }, []);

  const fetchPenjualan = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/penjualans");
      setPenjualan(res.data.data);
    } catch (error) {
      console.error("Gagal memuat data penjualan:", error);
    }
  };

  const fetchPelanggans = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/pelanggans");
      setPelanggans(res.data.data);
    } catch (error) {
      console.error("Gagal memuat data pelanggan:", error);
    }
  };

  const hitungSubtotal = (itemPenjualan) => {
    if (!itemPenjualan || itemPenjualan.length === 0) return 0;
    return itemPenjualan.reduce((total, item) => {
      const harga = item.barang ? item.barang.harga : 0;
      const qty = item.qty || 0;
      return total + harga * qty;
    }, 0);
  };

  const handleEditClick = (id, tanggal, idPelanggan) => {
    setEditId(id);
    setEditTanggal(tanggal);
    setEditIdPelanggan(idPelanggan);
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`http://localhost:8000/api/penjualans/${id}`, {
        tanggal: editTanggal,
        id_pelanggan: editIdPelanggan,
      });
      setEditId(null);
      fetchPenjualan();
    } catch (error) {
      console.error("Gagal mengupdate data:", error);
      alert("Gagal mengupdate data penjualan");
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setEditTanggal("");
    setEditIdPelanggan("");
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus data penjualan ini? Semua item penjualan terkait juga akan dihapus.')) {
      try {
        await axios.delete(`http://localhost:8000/api/penjualans/${id}`);
        fetchPenjualan();
        const newTotalPages = Math.ceil((penjualan.length - 1) / itemsPerPage);
        if (currentPage > newTotalPages && newTotalPages > 0) {
          setCurrentPage(newTotalPages);
        }
        alert("Data penjualan berhasil dihapus ✅");
      } catch (error) {
        console.error("Gagal menghapus data:", error);
        alert("Gagal menghapus data penjualan ❌");
      }
    }
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = penjualan.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(penjualan.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  return (
    <div className={`w-full min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950'} py-4 sm:py-8 px-2 sm:px-4`}>
      <div className="max-w-7xl mx-auto">
        <div className={`rounded-lg shadow-2xl p-4 sm:p-8 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          {/* Header with Dark Mode Toggle */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 sm:mb-8 gap-4">
            <h1 className={`text-2xl sm:text-3xl font-bold ${darkMode ? 'text-white' : 'text-blue-950'}`}>
              Data Penjualan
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

          {/* Items per page selector */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
            <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Total: <span className="font-semibold">{penjualan.length}</span> data
            </div>
            <div className="flex items-center gap-2">
              <label className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Tampilkan:
              </label>
              <select
                value={itemsPerPage}
                onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                className={`px-3 py-1 border-2 rounded-lg focus:outline-none text-sm ${
                  darkMode 
                    ? 'bg-gray-600 border-gray-500 text-white focus:border-blue-400' 
                    : 'bg-white border-blue-200 text-gray-900 focus:border-blue-500'
                }`}
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                data per halaman
              </span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-lg">
            <table className={`w-full border-collapse ${darkMode ? 'bg-gray-700' : 'bg-white'}`}>
              <thead>
                <tr className={darkMode ? 'bg-gray-900 text-white' : 'bg-blue-900 text-white'}>
                  <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>No</th>
                  <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>ID Nota</th>
                  <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Tanggal</th>
                  <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Nama Pelanggan</th>
                  <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Subtotal</th>
                  <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length === 0 ? (
                  <tr>
                    <td colSpan="6" className={`border-2 px-4 py-8 text-center ${darkMode ? 'border-gray-600 text-gray-400' : 'border-blue-200 text-gray-500'}`}>
                      Belum ada data penjualan
                    </td>
                  </tr>
                ) : (
                  currentItems.map((p, index) => (
                    <tr key={p.id} className={`transition ${darkMode ? 'hover:bg-gray-600' : 'hover:bg-blue-50'}`}>
                      <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                        {indexOfFirstItem + index + 1}
                      </td>
                      <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                        {p.id_nota}
                      </td>
                      <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                        {editId === p.id ? (
                          <input
                            type="date"
                            value={editTanggal}
                            onChange={(e) => setEditTanggal(e.target.value)}
                            className={`w-full px-2 py-1 border-2 rounded focus:outline-none text-sm ${
                              darkMode 
                                ? 'bg-gray-600 border-gray-500 text-white focus:border-blue-400' 
                                : 'bg-white border-blue-300 text-gray-900 focus:border-blue-500'
                            }`}
                          />
                        ) : (
                          p.tanggal
                        )}
                      </td>
                      <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                        {editId === p.id ? (
                          <select
                            value={editIdPelanggan}
                            onChange={(e) => setEditIdPelanggan(e.target.value)}
                            className={`w-full px-2 py-1 border-2 rounded focus:outline-none text-sm ${
                              darkMode 
                                ? 'bg-gray-600 border-gray-500 text-white focus:border-blue-400' 
                                : 'bg-white border-blue-300 text-gray-900 focus:border-blue-500'
                            }`}
                          >
                            <option value="">-- Pilih Pelanggan --</option>
                            {pelanggans.map((pel) => (
                              <option key={pel.id_pelanggan} value={pel.id_pelanggan}>
                                {pel.nama}
                              </option>
                            ))}
                          </select>
                        ) : (
                          p.pelanggan ? p.pelanggan.nama : "Tidak ada"
                        )}
                      </td>
                      <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                        Rp {hitungSubtotal(p.item_penjualan).toLocaleString("id-ID")}
                      </td>
                      <td className={`border-2 px-2 sm:px-4 py-3 text-center ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                        {editId === p.id ? (
                          <div className="flex flex-col sm:flex-row gap-2 justify-center">
                            <button
                              onClick={() => handleSave(p.id)}
                              className="px-3 py-1.5 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
                            >
                              Simpan
                            </button>
                            <button
                              onClick={handleCancel}
                              className="px-3 py-1.5 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row gap-2 justify-center">
                            <button
                              onClick={() => handleEditClick(p.id, p.tanggal, p.id_pelanggan)}
                              className="px-3 py-1.5 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600 transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(p.id)}
                              className="px-3 py-1.5 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition"
                            >
                              Hapus
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Menampilkan {indexOfFirstItem + 1} - {Math.min(indexOfLastItem, penjualan.length)} dari {penjualan.length} data
              </div>
              
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-3 py-1 rounded transition text-sm ${
                    darkMode
                      ? 'bg-gray-600 text-white hover:bg-gray-500 disabled:bg-gray-700 disabled:text-gray-500'
                      : 'bg-blue-900 text-white hover:bg-blue-800 disabled:bg-gray-300 disabled:text-gray-500'
                  } disabled:cursor-not-allowed`}
                >
                  « Prev
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => {
                  if (
                    number === 1 ||
                    number === totalPages ||
                    (number >= currentPage - 1 && number <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={number}
                        onClick={() => paginate(number)}
                        className={`px-3 py-1 rounded transition text-sm ${
                          currentPage === number
                            ? darkMode
                              ? 'bg-blue-500 text-white'
                              : 'bg-blue-900 text-white'
                            : darkMode
                            ? 'bg-gray-600 text-white hover:bg-gray-500'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {number}
                      </button>
                    );
                  } else if (
                    number === currentPage - 2 ||
                    number === currentPage + 2
                  ) {
                    return <span key={number} className={darkMode ? 'text-gray-400' : 'text-gray-600'}>...</span>;
                  }
                  return null;
                })}
                
                <button
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-1 rounded transition text-sm ${
                    darkMode
                      ? 'bg-gray-600 text-white hover:bg-gray-500 disabled:bg-gray-700 disabled:text-gray-500'
                      : 'bg-blue-900 text-white hover:bg-blue-800 disabled:bg-gray-300 disabled:text-gray-500'
                  } disabled:cursor-not-allowed`}
                >
                  Next »
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}