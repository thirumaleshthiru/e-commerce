import { useState, useEffect } from 'react';
import axiosInstance from '../utils/axiosInstance';
import { useAuth } from '../utils/AuthContext';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: ''
  });
  const [formLoading, setFormLoading] = useState(false);
  const { logout, token } = useAuth();

  useEffect(() => {
    fetchProfile();
    fetchUserProducts();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axiosInstance.get('/api/auth/profile', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setUser(response.data.user);
    } catch (err) {
      setError('Failed to fetch profile');
      if (err.response?.status === 401) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchUserProducts = async () => {
    try {
      const response = await axiosInstance.get('/api/products/user/all', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setProducts(response.data.products);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    }
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setFormData({ title: '', description: '', price: '' });
    setShowModal(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      description: product.description,
      price: product.price
    });
    setShowModal(true);
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await axiosInstance.delete(`/api/products/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      fetchUserProducts(); // Refresh the list
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);

    try {
      if (editingProduct) {
        // Update product
        await axiosInstance.put(`/api/products/${editingProduct._id}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
      } else {
        // Create product
        await axiosInstance.post('/api/products', formData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
      }
      
      setShowModal(false);
      fetchUserProducts(); // Refresh the list
      setFormData({ title: '', description: '', price: '' });
    } catch (err) {
      alert('Failed to save product');
    } finally {
      setFormLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-black text-xl">LOADING...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="text-black text-xl mb-4">{error}</div>
          <button
            onClick={handleLogout}
            className="bg-black text-white py-2 px-6 hover:bg-gray-800 transition-colors"
          >
            GO BACK
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
 
      <div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-2xl font-bold text-black">DASHBOARD</h1>
            <button
              onClick={handleLogout}
              className="bg-black text-white py-2 px-6 hover:bg-gray-800 transition-colors font-medium"
            >
              LOGOUT
            </button>
          </div>
        </div>
      </div>

 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
 
          <div className="border border-black p-6">
            <h2 className="text-xl font-bold mb-4 text-black">PROFILE</h2>
            <div className="space-y-3">
              <div>
                <span className="font-medium text-black">Name:</span>
                <div className="text-black mt-1">{user?.name}</div>
              </div>
              <div>
                <span className="font-medium text-black">Email:</span>
                <div className="text-black mt-1">{user?.email}</div>
              </div>
            </div>
          </div>

      
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-black">MY PRODUCTS</h2>
              <button
                onClick={handleAddProduct}
                className="bg-black text-white py-2 px-4 hover:bg-gray-800 transition-colors font-medium"
              >
                ADD PRODUCT
              </button>
            </div>

            {products.length === 0 ? (
              <div className="border border-black p-8 text-center">
                <p className="text-black">No products yet. Create your first product!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {products.map((product) => (
                  <div key={product._id} className="border border-black p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-bold text-black text-lg">{product.title}</h3>
                        <p className="text-black mt-1">{product.description}</p>
                        <p className="text-black font-medium mt-2"> ₹{product.price}</p>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="bg-gray-100 text-black py-1 px-3 hover:bg-gray-200 transition-colors text-sm border border-black"
                        >
                          EDIT
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product._id)}
                          className="bg-black text-white py-1 px-3 hover:bg-gray-800 transition-colors text-sm"
                        >
                          DELETE
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

       {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-black p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-black">
                {editingProduct ? 'EDIT PRODUCT' : 'ADD PRODUCT'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-black hover:bg-gray-100 p-1 border border-black"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Product Title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-black bg-white text-black placeholder-gray-500 focus:outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <textarea
                  placeholder="Product Description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows="3"
                  className="w-full px-3 py-2 border border-black bg-white text-black placeholder-gray-500 focus:outline-none focus:border-gray-400 resize-none"
                />
              </div>

              <div>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Price"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-black bg-white text-black placeholder-gray-500 focus:outline-none focus:border-gray-400"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2 px-4 border border-black text-black hover:bg-gray-100 transition-colors"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  disabled={formLoading}
                  className="flex-1 py-2 px-4 bg-black text-white hover:bg-gray-800 transition-colors disabled:bg-gray-400"
                >
                  {formLoading ? 'SAVING...' : 'SAVE'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;