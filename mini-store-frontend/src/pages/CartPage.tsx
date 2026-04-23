import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, removeFromCart, checkoutCart } from '../store/cartSlice';
import { type RootState, type AppDispatch } from '../store/store';
import toast from 'react-hot-toast';

export default function CartPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, status } = useSelector((state: RootState) => state.cart);
  const authStatus = useSelector((state: RootState) => state.auth.token);

  // Загружаем корзину при открытии страницы или если статус 'idle' (после добавления нового товара)
  useEffect(() => {
    if (authStatus && status === 'idle') {
      dispatch(fetchCart());
    }
  }, [dispatch, authStatus, status]);

  // total sum
  const totalPrice = items.reduce((sum, item) => sum + item.quantity * item.product.price, 0);

  const handleDelete = async (cartItemId: number) => {
    try {
      await dispatch(removeFromCart(cartItemId)).unwrap();
      toast.success('Товар удален из корзины');
    } catch (error) {
      toast.error('Ошибка при удалении');
    }
  };

  const handleCheckout = async () => {
    const toastId = toast.loading('Оформляем заказ...');
    try {
      await dispatch(checkoutCart()).unwrap();
      toast.success('Заказ успешно оформлен! 🎉', { id: toastId, duration: 4000 });
    } catch (error) {
      toast.error('Ошибка при оформлении заказа', { id: toastId });
    }
  };

  if (!authStatus) {
    return (
      <div className="text-center p-12">
        <h2 className="text-2xl font-bold text-gray-700">Корзина недоступна</h2>
        <p className="text-gray-500 mt-2">Пожалуйста, войдите в аккаунт, чтобы просматривать корзину.</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center p-12">
        <h2 className="text-3xl font-bold text-gray-700 mb-4">Ваша корзина пуста 🛒</h2>
        <p className="text-gray-500">Возвращайтесь в каталог и добавьте что-нибудь классное!</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Оформление заказа</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Список товаров */}
        <div className="flex-grow space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex bg-white p-4 rounded-xl shadow-sm border border-gray-100 items-center gap-4">
              <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center">
                {item.product.imageUrl ? (
                  <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs text-gray-400">Нет фото</span>
                )}
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-lg text-gray-900">{item.product.name}</h3>
                <p className="text-sm text-gray-500">{item.product.category}</p>
                <div className="mt-2 text-sm font-medium text-gray-700">
                  Количество: {item.quantity} шт.
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-extrabold text-gray-900 mb-2">
                  {item.product.price * item.quantity} ₽
                </div>
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* checkout */}
        <div className="w-full lg:w-1/3">
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Ваш заказ</h2>
            <div className="flex justify-between mb-2 text-gray-600">
              <span>Товары ({items.length}):</span>
              <span>{totalPrice} ₽</span>
            </div>
            <div className="flex justify-between mb-6 text-gray-600">
              <span>Доставка:</span>
              <span className="text-green-600 font-medium">Бесплатно</span>
            </div>
            <div className="border-t border-gray-200 pt-4 mb-6 flex justify-between items-center">
              <span className="text-lg font-bold text-gray-800">Итого:</span>
              <span className="text-2xl font-extrabold text-blue-600">{totalPrice} ₽</span>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md hover:shadow-lg"
            >
              Оплатить заказ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}