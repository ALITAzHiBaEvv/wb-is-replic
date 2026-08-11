import React, { useState } from 'react';
import { 
  ShoppingBag, Heart, Search, MapPin, User, ShoppingCart, 
  Menu, Camera, Star, ArrowLeft, Trash2, X, MessageSquare 
} from 'lucide-react';

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Стол письменный c выдвижным ящиком', brand: 'peremena', price: 10365, oldPrice: 20490, rating: 4.5, reviews: 131, date: '21 августа', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&auto=format&fit=crop&q=80', category: 'Мебель' },
  { id: 2, name: 'Пептид Ретатрутид (Retatrutide)', brand: 'GamaPeptides', price: 13219, oldPrice: 39170, rating: 5.0, reviews: 25, date: '17 августа', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&auto=format&fit=crop&q=80', category: 'Красота' },
  { id: 3, name: 'Шезлонг деревянный для дачи и дома', brand: 'WoodStyle', price: 5261, oldPrice: 11116, rating: 4.6, reviews: 286, date: '21 августа', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&auto=format&fit=crop&q=80', category: 'Дача' },
  { id: 4, name: 'Набор для рисования и творчества', brand: 'For your Dream', price: 2793, oldPrice: 12162, rating: 4.8, reviews: 20, date: '21 августа', image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&auto=format&fit=crop&q=80', category: 'Детям' },
  { id: 5, name: 'Робот мойщик окон с распылением', brand: 'ZUTTI', price: 5794, oldPrice: 31230, rating: 4.8, reviews: 4560, date: '25 августа', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&auto=format&fit=crop&q=80', category: 'Техника' },
  { id: 6, name: 'Стеллаж для игрушек и книг', brand: 'peremena', price: 7002, oldPrice: 13772, rating: 4.8, reviews: 341, date: '21 августа', image: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=400&auto=format&fit=crop&q=80', category: 'Мебель' },
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState('catalog');
  const [showCookie, setShowCookie] = useState(true);

  const categories = ['Все', 'Мебель', 'Красота', 'Дача', 'Детям', 'Техника'];

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, count: item.count + 1 } : item);
      }
      return [...prev, { ...product, count: 1 }];
    });
  };

  const updateCartCount = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newCount = item.count + delta;
        return newCount > 0 ? { ...item, count: newCount } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const filteredProducts = INITIAL_PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Все' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const favoriteProducts = INITIAL_PRODUCTS.filter(p => favorites.includes(p.id));
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.count, 0);

  const renderProductCard = (p) => {
    const isFav = favorites.includes(p.id);
    const discount = Math.round((1 - p.price / p.oldPrice) * 100);
    return (
      <div key={p.id} className="bg-white rounded-2xl p-2.5 shadow-sm flex flex-col justify-between relative group border border-gray-100">
        <button onClick={() => toggleFavorite(p.id)} className="absolute top-4 right-4 z-10 text-gray-400 hover:text-red-500 bg-white/80 rounded-full p-1 shadow-sm">
          <Heart size={18} className={isFav ? "fill-red-500 text-red-500" : ""} />
        </button>
        <div>
          <div className="aspect-[3/4] rounded-xl bg-gray-100 mb-2 overflow-hidden relative">
            <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
            <span className="absolute bottom-2 left-2 bg-red-500 text-white text-[10px] font-bold px-1 rounded">-{discount}%</span>
          </div>
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-base font-bold">{p.price.toLocaleString()} сом</span>
            <span className="text-xs text-gray-400 line-through">{p.oldPrice.toLocaleString()}</span>
          </div>
          <p className="text-xs text-gray-500 truncate mb-1"><span className="font-semibold text-gray-700">{p.brand}</span> / {p.name}</p>
          <div className="flex items-center gap-1 text-xs text-gray-600 mb-3">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span className="font-bold">{p.rating}</span>
            <span className="text-gray-400">• {p.reviews}</span>
          </div>
        </div>
        <button onClick={() => addToCart(p)} className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2 rounded-xl transition flex items-center justify-center gap-1">
          <ShoppingCart size={14} />
          <span>{p.date}</span>
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 pb-20 font-sans">
      <header className="wb-gradient text-white sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-1 text-xs flex justify-between items-center opacity-90 border-b border-white/10">
          <div className="flex items-center gap-1"><MapPin size={14} /><span>Бишкек</span></div>
          <div className="flex gap-4"><a href="#">WB Клуб</a><a href="#">Бренды</a><a href="#">Для бизнеса</a></div>
          <span className="font-bold bg-white/20 px-2 py-0.5 rounded">KGS</span>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <button onClick={() => setActiveTab('catalog')} className="text-2xl font-black tracking-tighter text-white">wildberries</button>
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Найти на Wildberries" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-2 pl-4 pr-10 rounded-xl text-gray-900 text-sm focus:outline-none"
            />
            <Camera size={18} className="absolute right-3 top-2.5 text-gray-400" />
          </div>
          <div className="flex items-center gap-5 text-xs font-medium">
            <button onClick={() => setActiveTab('favorites')} className="flex flex-col items-center relative hover:opacity-80">
              <Heart size={20} className={favorites.length > 0 ? "fill-red-500 text-red-500" : ""} />
              <span>Избранное</span>
              {favorites.length > 0 && <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{favorites.length}</span>}
            </button>
            <button onClick={() => setActiveTab('cart')} className="flex flex-col items-center relative hover:opacity-80">
              <ShoppingCart size={20} />
              <span>Корзина</span>
              {cart.length > 0 && <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{cart.reduce((a,b)=>a+b.count,0)}</span>}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-6">
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${selectedCategory === cat ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-200'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {filteredProducts.map(renderProductCard)}
            </div>
          </div>
        )}

        {activeTab === 'favorites' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Избранное</h1>
              <button onClick={() => setActiveTab('catalog')} className="text-sm text-purple-600 hover:underline flex items-center gap-1">
                <ArrowLeft size={16} /> Вернуться в каталог
              </button>
            </div>
            {favoriteProducts.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl text-center space-y-3">
                <Heart size={48} className="mx-auto text-gray-300" />
                <p className="text-gray-500 font-medium">В избранном пока ничего нет</p>
                <button onClick={() => setActiveTab('catalog')} className="bg-purple-600 text-white px-5 py-2 rounded-xl text-sm font-semibold">Перейти к покупкам</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {favoriteProducts.map(renderProductCard)}
              </div>
            )}
          </div>
        )}

        {activeTab === 'cart' && (
          <div className="bg-white p-6 rounded-2xl shadow-sm max-w-2xl mx-auto space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2"><ShoppingCart /> Корзина</h2>
              <button onClick={() => setActiveTab('catalog')} className="text-sm text-purple-600 hover:underline">В каталог</button>
            </div>
            {cart.length === 0 ? <p className="text-gray-500 py-6 text-center">Корзина пуста</p> : (
              <div className="space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between border-b pb-3">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-16 object-cover rounded-lg" />
                      <div>
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.price.toLocaleString()} сом</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateCartCount(item.id, -1)} className="w-7 h-7 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center font-bold text-gray-600">-</button>
                      <span className="text-sm font-bold w-4 text-center">{item.count}</span>
                      <button onClick={() => updateCartCount(item.id, 1)} className="w-7 h-7 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center font-bold text-gray-600">+</button>
                    </div>
                  </div>
                ))}
                <div className="pt-2 flex justify-between items-center text-lg font-bold">
                  <span>Итого:</span>
                  <span>{cartTotal.toLocaleString()} сом</span>
                </div>
                <button onClick={() => alert('Заказ оформлен!')} className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-bold transition">Оформить заказ</button>
              </div>
            )}
          </div>
        )}
      </main>

      {showCookie && (
        <div className="fixed bottom-4 left-4 z-50 bg-gray-900/90 text-white text-xs p-3 rounded-2xl max-w-sm flex items-center justify-between gap-3 shadow-xl">
          <span>Мы используем <b>cookies</b> для улучшения работы сайта.</span>
          <button onClick={() => setShowCookie(false)} className="bg-white text-gray-900 px-3 py-1 rounded-xl font-bold hover:bg-gray-200 transition">Окей</button>
        </div>
      )}
    </div>
  );
}
