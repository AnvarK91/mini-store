import { useEffect } from 'react'; 
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useSelector, useDispatch } from 'react-redux';
import { type RootState, type AppDispatch } from './store/store';
import { logout } from './store/authSlice';
import { fetchCart } from './store/cartSlice'; 
import toast from 'react-hot-toast';
import RegisterPage from './pages/RegisterPage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const authStatus = useSelector((state: RootState) => state.auth.token);

  
  let userRole = null;
  if (authStatus) {
    try {
      userRole = JSON.parse(atob(authStatus.split('.')[1])).role;
    } 
    catch (e) {
      userRole = null;
    }
  }
  
  
  const { items, status } = useSelector((state: RootState) => state.cart);

  
  useEffect(() => {
    if (authStatus && status === 'idle') {
      dispatch(fetchCart());
    }
  }, [authStatus, status, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Вы успешно вышли из аккаунта ');
  };

  
  const cartItemsCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <BrowserRouter>
      <Toaster position="bottom-right" reverseOrder={false} />

      <div className="min-h-screen bg-gray-50 font-sans">

        <header className="bg-blue-600 text-white p-4 shadow-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Link to="/" className="text-2xl font-extrabold tracking-tight">Mini-Store</Link>

            <nav className="space-x-6 font-medium flex items-center">
              <Link to="/" className="hover:text-blue-200 transition-colors">Каталог</Link>

             
              <Link to="/cart" className="hover:text-blue-200 transition-colors flex items-center relative">
                Корзина
                
                {authStatus && cartItemsCount > 0 && (
                  <span className="ml-1 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-sm">
                    {cartItemsCount}
                  </span>
                )}
              </Link>
              {/* admins secrect button */}
              {userRole === 'ADMIN' && (
                <Link to="/admin" className="text-yellow-300 hover:text-yellow-100 transition-colors font-bold flex items-center gap-1">
                  <span>⚙️</span> Админка
                </Link>
              )}
              {authStatus ? (
                <button
                  onClick={handleLogout}
                  className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors font-bold"
                >
                  Выйти
                </button>
              ) : (
                <Link to="/login" className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors font-bold">
                  Войти
                </Link>
              )}
            </nav>
          </div>
        </header>

        <main className="max-w-6xl mx-auto mt-8 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 min-h-[500px]">
          <Routes>
            <Route path="/" element={<ProductsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;