import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Pelanggan() {
  const [pelanggans, setPelanggans] = useState([]);
  const [nama, setNama] = useState('');
  const [domisili, setDomisili] = useState('');
  const [jenisKelamin, setJenisKelamin] = useState('Laki-laki');
  const [editId, setEditId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await api.get('/pelanggans');
    setPelanggans(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { nama, domisili, jenis_kelamin: jenisKelamin };

    if (editId) {
      await api.put(`/pelanggans/${editId}`, data);
      setEditId(null);
    } else {
      await api.post('/pelanggans', data);
    }

    setNama('');
    setDomisili('');
    fetchData();
  };

  const handleEdit = (pelanggan) => {
    setEditId(pelanggan.id);
    setNama(pelanggan.nama);
    setDomisili(pelanggan.domisili);
    setJenisKelamin(pelanggan.jenis_kelamin);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus data ini?')) {
      await api.delete(`/pelanggans/${id}`);
      fetchData();
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setNama('');
    setDomisili('');
    setJenisKelamin('Laki-laki');
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = pelanggans.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(pelanggans.length / itemsPerPage);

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
              Data Pelanggan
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

          {/* Form */}
          <div className={`mb-6 sm:mb-8 p-4 sm:p-6 rounded-lg transition-colors duration-300 ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-blue-900'}`}>
                  Nama
                </label>
                <input
                  type="text"
                  placeholder="Masukkan nama"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none transition ${
                    darkMode 
                      ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400 focus:border-blue-400' 
                      : 'bg-white border-blue-200 text-gray-900 focus:border-blue-500'
                  }`}
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-blue-900'}`}>
                  Domisili
                </label>
                <input
                  type="text"
                  placeholder="Masukkan domisili"
                  value={domisili}
                  onChange={(e) => setDomisili(e.target.value)}
                  className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none transition ${
                    darkMode 
                      ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400 focus:border-blue-400' 
                      : 'bg-white border-blue-200 text-gray-900 focus:border-blue-500'
                  }`}
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-blue-900'}`}>
                  Jenis Kelamin
                </label>
                <select
                  value={jenisKelamin}
                  placeholder="Pilih jenis kelamin"
                  onChange={(e) => setJenisKelamin(e.target.value)}
                  className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none transition ${
                    darkMode 
                      ? 'bg-gray-600 border-gray-500 text-white focus:border-blue-400' 
                      : 'bg-white border-blue-200 text-gray-900 focus:border-blue-500'
                  }`}
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
            </div>
            
            <div className="flex gap-2 justify-center">
              <button 
                onClick={handleSubmit}
                disabled={!nama || !domisili}
                className={`px-6 sm:px-8 py-2 sm:py-3 font-semibold rounded-lg transition shadow-lg hover:shadow-xl disabled:cursor-not-allowed ${
                  darkMode
                    ? 'bg-blue-600 text-white hover:bg-blue-500 disabled:bg-gray-600'
                    : 'bg-blue-900 text-white hover:bg-blue-800 disabled:bg-gray-400'
                }`}
              >
                {editId ? 'Update Data' : 'Tambah Data'}
              </button>

              {editId && (
                <button 
                  onClick={handleCancel}
                  className={`px-6 py-2 font-semibold rounded-lg transition shadow-lg hover:shadow-xl ${
                    darkMode
                      ? 'bg-gray-600 text-white hover:bg-gray-500'
                      : 'bg-gray-500 text-white hover:bg-gray-600'
                  }`}
                >
                  Batal
                </button>
              )}
            </div>
          </div>

          {/* Items per page selector */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
            <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Total: <span className="font-semibold">{pelanggans.length}</span> data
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
                  <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Nama</th>
                  <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Domisili</th>
                  <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Jenis Kelamin</th>
                  <th className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600' : 'border-blue-800'}`}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length === 0 ? (
                  <tr>
                    <td colSpan="5" className={`border-2 px-4 py-8 text-center ${darkMode ? 'border-gray-600 text-gray-400' : 'border-blue-200 text-gray-500'}`}>
                      Belum ada data pelanggan
                    </td>
                  </tr>
                ) : (
                  currentItems.map((p, index) => (
                    <tr key={p.id} className={`transition ${darkMode ? 'hover:bg-gray-600' : 'hover:bg-blue-50'}`}>
                      <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                        {indexOfFirstItem + index + 1}
                      </td>
                      <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                        {p.nama.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())}
                      </td>
                      <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                        {p.domisili.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())}
                      </td>
                      <td className={`border-2 px-2 sm:px-4 py-3 text-center text-sm sm:text-base ${darkMode ? 'border-gray-600 text-gray-200' : 'border-blue-200 text-gray-900'}`}>
                        {p.jenis_kelamin}
                      </td>
                      <td className={`border-2 px-2 sm:px-4 py-3 text-center ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                        <div className="flex flex-col sm:flex-row gap-2 justify-center">
                          <button 
                            onClick={() => handleEdit(p)}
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
                Menampilkan {indexOfFirstItem + 1} - {Math.min(indexOfLastItem, pelanggans.length)} dari {pelanggans.length} data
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