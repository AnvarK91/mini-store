import { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';
import { type RootState, type AppDispatch } from '../store/store';
import toast from 'react-hot-toast';

export default function ProductsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, status, error } = useSelector((state: RootState) => state.products);
  const authStatus = useSelector((state: RootState) => state.auth.token);

  //local states for filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [sortOrder, setSortOrder] = useState('none'); // 'none', 'asc' (дешевые), 'desc' (дорогие)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  
  // useMemo запоминает результат, чтобы не пересчитывать это при каждом вводе буквы в поиск
  const categories = useMemo(() => {
    const allCategories = items.map(item => item.category);
    return ['Все', ...new Set(allCategories)]; // Set убирает дубликаты
  }, [items]);

 
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...items]; // Делаем копию массива товаров

   
    if (selectedCategory !== 'Все') {
      result = result.filter(item => item.category === selectedCategory);
    }

  
    if (searchQuery.trim() !== '') {
      result = result.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

   
    if (sortOrder === 'asc') {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortOrder === 'desc') {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return result;
  }, [items, searchQuery, selectedCategory, sortOrder]);

  const handleAddToCart = async (productId: number) => {
    if (!authStatus) {
      toast.error("Пожалуйста, войдите в аккаунт!");
      return;
    }
    const toastId = toast.loading('Добавляем в корзину...');
    try {
      await dispatch(addToCart(productId)).unwrap();
      toast.success("Товар добавлен в корзину!", { id: toastId });
    } catch (error) {
      toast.error("Ошибка при добавлении!", { id: toastId });
    }
  };

  if (status === 'loading') return <div className="text-center p-12 text-xl font-medium text-gray-500">Загрузка товаров...</div>;
  if (status === 'failed') return <div className="text-center p-12 text-red-500 font-medium">Ошибка: {error}</div>;

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Каталог товаров</h1>

      {/* panl filters & search*/}
      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-8 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
        
       
        <div className="w-full md:w-1/2 relative">
          <input
            type="text"
            placeholder="Поиск товаров по названию..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border border-gray-300 rounded-lg pl-4 pr-10 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
         
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 font-bold"
            >
              ✕
            </button>
          )}
        </div>

        
        <div className="flex gap-4 w-full md:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full md:w-auto border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white cursor-pointer font-medium text-gray-700"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat === 'Все' ? 'Все категории' : cat}</option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full md:w-auto border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white cursor-pointer font-medium text-gray-700"
          >
            <option value="none">Без сортировки</option>
            <option value="asc">Сначала дешевые</option>
            <option value="desc">Сначала дорогие</option>
          </select>
        </div>
      </div>

      {/*prodct sets*/}
      {filteredAndSortedProducts.length === 0 ? (
        <div className="text-center p-16 border-2 border-dashed border-gray-200 rounded-xl">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="text-xl font-bold text-gray-700 mb-2">Товары не найдены</h2>
          <p className="text-gray-500">Попробуйте изменить параметры фильтрации или поиска.</p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedCategory('Все'); setSortOrder('none'); }}
            className="mt-4 text-blue-600 hover:underline font-medium"
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredAndSortedProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col overflow-hidden group">
              <div className="h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} className="object-cover h-full w-full group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <span className="text-gray-400">Нет фото</span>
                )}
              </div>
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold tracking-wide uppercase text-blue-600 mb-1 block">
                    {product.category}
                  </span>
                  <h2 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1" title={product.name}>
                    {product.name}
                  </h2>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                    {product.description}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xl font-extrabold text-gray-900">{product.price} ₽</span>
                  <button 
                    onClick={() => handleAddToCart(product.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm shadow-sm"
                  >
                    В корзину
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}