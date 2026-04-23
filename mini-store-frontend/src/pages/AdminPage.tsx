import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, createProduct, updateProduct, deleteProduct, type Product } from '../store/productsSlice';
import { type RootState, type AppDispatch } from '../store/store';
import toast from 'react-hot-toast';

export default function AdminPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, status } = useSelector((state: RootState) => state.products);
  const authStatus = useSelector((state: RootState) => state.auth.token);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    imageUrl: ''
  });


  const getUserRole = () => {
    if (!authStatus) return null;
    try {
      const payload = JSON.parse(atob(authStatus.split('.')[1]));
      return payload.role;
    } catch (e) {
      return null;
    }
  };

  const userRole = getUserRole();

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (userRole !== 'ADMIN') {
    return (
      <div className="text-center p-16">
        <div className="text-6xl mb-4">🛑</div>
        <h2 className="text-3xl font-bold text-red-600 mb-2">Доступ запрещен</h2>
        <p className="text-gray-600">Эта страница доступна только администраторам.</p>
      </div>
    );
  }

  // fro new prdct
  const handleAddNew = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', price: '', category: '', imageUrl: '' });
    setIsModalOpen(true);
  };

  // form for edit
  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      imageUrl: product.imageUrl || ''
    });
    setIsModalOpen(true);
  };

  // delete
  const handleDelete = async (id: number) => {
    if (!window.confirm('Точно удалить этот товар?')) return;
    const toastId = toast.loading('Удаляем...');
    try {
      await dispatch(deleteProduct(id)).unwrap();
      toast.success('Товар удален', { id: toastId });
    } catch (error) {
      toast.error('Ошибка при удалении', { id: toastId });
    }
  };

  // CU
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const toastId = toast.loading('Сохраняем...');
    
    const productData = {
      ...formData,
      price: Number(formData.price) // Бэкенд ждет число
    };

    try {
      if (editingId) {
        await dispatch(updateProduct({ id: editingId, data: productData })).unwrap();
        toast.success('Товар обновлен!', { id: toastId });
      } else {
        await dispatch(createProduct(productData)).unwrap();
        toast.success('Новый товар добавлен!', { id: toastId });
      }
      setIsModalOpen(false); // Закрываем окно при успехе
    } catch (error) {
      toast.error('Ошибка при сохранении', { id: toastId });
    }
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Панель управления ⚙️</h1>
        <button 
          onClick={handleAddNew}
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-md"
        >
          + Добавить товар
        </button>
      </div>

      {/* prodct table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
              <th className="p-4 font-semibold">Фото</th>
              <th className="p-4 font-semibold">Название</th>
              <th className="p-4 font-semibold">Категория</th>
              <th className="p-4 font-semibold">Цена</th>
              <th className="p-4 font-semibold text-right">Действия</th>
            </tr>
          </thead>
          <tbody>
            {items.map((product) => (
              <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="p-4">
                  <div className="w-12 h-12 bg-gray-200 rounded object-cover overflow-hidden">
                    {product.imageUrl ? <img src={product.imageUrl} alt="img" className="w-full h-full object-cover" /> : null}
                  </div>
                </td>
                <td className="p-4 font-medium text-gray-800">{product.name}</td>
                <td className="p-4 text-gray-600">{product.category}</td>
                <td className="p-4 font-bold text-blue-600">{product.price} ₽</td>
                <td className="p-4 text-right space-x-3">
                  <button onClick={() => handleEdit(product)} className="text-blue-500 hover:text-blue-700 font-medium">Ред.</button>
                  <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:text-red-700 font-medium">Удалить</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-8 text-gray-500">Товаров пока нет.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 relative">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              {editingId ? 'Редактировать товар' : 'Новый товар'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Название</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div className="flex gap-4">
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Цена (сомони)</label>
                  <input required type="number" min="0" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Категория</label>
                  <input required type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Описание</label>
                <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">URL Картинки (необязательно)</label>
                <input type="text" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none placeholder-gray-400" placeholder="https://..." />
              </div>
              
              <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors font-medium">Отмена</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-bold">Сохранить</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}