import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../store/authSlice';
import { type RootState, type AppDispatch } from '../store/store';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { status } = useSelector((state: RootState) => state.auth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
   
    const toastId = toast.loading('Вход в систему...');
    
    try {
      // unwrap() позволяет нам поймать ошибку прямо здесь через try/catch
      await dispatch(loginUser({ email, password })).unwrap();
      
      
      toast.success('Добро пожаловать!', { id: toastId });
      navigate('/');
    } catch (error: any) {
      
      const errorMessage = typeof error === 'string' ? error : 'Ошибка при входе';
      toast.error(errorMessage, { id: toastId });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md border border-gray-100">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Вход в аккаунт</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Пароль</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <button 
            type="submit" 
            disabled={status === 'loading'}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-blue-400"
          >
            {status === 'loading' ? 'Вход...' : 'Войти'}
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-600 border-t pt-4">
          Нет аккаунта?{' '}
          <Link to="/register" className="text-blue-600 hover:underline font-semibold">
            Зарегистрироваться
          </Link>
        </div>
      </div>
    </div>
  );
}