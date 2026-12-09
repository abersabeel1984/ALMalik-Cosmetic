"use client";

import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, MessageCircle, Star, Camera, ChevronDown } from 'lucide-react';

export default function KingCosmeticsStore() {
  const [cart, setCart] = useState<{ id: number; name: string; price: number; quantity: number }[]>([]);
  const [wishlist, setWishlist] = useState<{ id: number; name: string; price: number; image: string; category: string }[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [reviews, setReviews] = useState<{ id: number; name: string; rating: number; text: string; photo: string | null; date: string }[]>([
    { id: 1, name: 'سارة', rating: 5, text: 'منتجات رائعة جداً والتوصيل سريع!', photo: null, date: '2026-03-01' }
  ]);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, text: '', photo: null as string | null });
  const [activeSection, setActiveSection] = useState('products');
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const products = [
    { id: 1, name: 'كريم الترطيب الملكي', category: 'عناية بالبشرة', price: 150, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80' },
    { id: 2, name: 'سيروم فيتامين سي', category: 'عناية بالبشرة', price: 200, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80' },
    { id: 3, name: 'أحمر شفاه مخملي', category: 'مكياج', price: 90, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80' },
    { id: 4, name: 'عطر العود الفاخر', category: 'عطور', price: 350, image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=500&q=80' }
  ];

  const addToCart = (product: { id: number; name: string; price: number }) => {
    setCart((prevCart) => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const toggleWishlist = (product: { id: number; name: string; price: number; image: string; category: string }) => {
    setWishlist(prev => 
      prev.some(item => item.id === product.id) 
        ? prev.filter(item => item.id !== product.id)
        : [...prev, product]
    );
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewReview({ ...newReview, photo: URL.createObjectURL(e.target.files[0]) });
    }
  };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.text) return;
    setReviews([
      ...reviews,
      {
        id: Date.now(),
        name: newReview.name,
        rating: newReview.rating,
        text: newReview.text,
        photo: newReview.photo,
        date: new Date().toISOString().split('T')[0]
      }
    ]);
    setNewReview({ name: '', rating: 5, text: '', photo: null });
  };

  const filteredProducts = products.filter(p => p.name.includes(searchQuery));

  return (
    <div className="font-sans min-h-screen text-gray-800" style={{ backgroundColor: '#FDFBF7', backgroundImage: 'radial-gradient(at 0% 0%, #FCE8E6 0px, transparent 50%), radial-gradient(at 100% 100%, #FDF0ED 0px, transparent 50%)' }}>
      {/* Navigation */}
      <nav className="bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-rose-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-rose-950 cursor-pointer" onClick={() => setActiveSection('products')}>
            الملك لمستحضرات التجميل
          </h1>
          
          <div className="flex items-center space-x-6 text-sm font-medium">
            <button onClick={() => setActiveSection('products')} className="text-rose-900 hover:text-rose-600 transition">المنتجات</button>
            <button onClick={() => setActiveSection('about')} className="text-rose-900 hover:text-rose-600 transition">عن الملك</button>
            <button onClick={() => setActiveSection('faq')} className="text-rose-900 hover:text-rose-600 transition">الأسئلة الشائعة</button>
            <button onClick={() => setActiveSection('reviews')} className="text-rose-900 hover:text-rose-600 transition">التقييمات</button>
            
            <button onClick={() => setActiveSection('wishlist')} className="relative p-2 text-rose-900 hover:text-rose-600">
              <Heart className={wishlist.length > 0 ? "fill-rose-500 text-rose-500" : ""} />
              {wishlist.length > 0 && <span className="absolute top-0 right-0 bg-rose-500 text-white rounded-full text-xs w-4 h-4 flex items-center justify-center">{wishlist.length}</span>}
            </button>

            <button onClick={() => setActiveSection('cart')} className="relative p-2 text-rose-900 hover:text-rose-600">
              <ShoppingBag />
              {cart.reduce((sum, item) => sum + item.quantity, 0) > 0 && (
                <span className="absolute top-0 right-0 bg-rose-950 text-white rounded-full text-xs w-4 h-4 flex items-center justify-center">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Soft Hero Section */}
        {activeSection === 'products' && (
          <div className="mb-10 rounded-3xl overflow-hidden shadow-lg relative bg-gradient-to-l from-rose-200/80 via-rose-100/60 to-amber-50/50 border border-white/80">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center">
              <div className="p-8 md:p-12 space-y-4">
                <span className="text-sm font-semibold tracking-wider uppercase text-rose-700 bg-white/60 px-3 py-1 rounded-full w-fit">جمال طبيعي</span>
                <h2 className="text-4xl font-bold text-rose-950 leading-tight">سحر العناية الفائقة ببشرتك</h2>
                <p className="text-rose-800/80 leading-relaxed">اكتشفي مجموعتنا الملكية المصممة بعناية فائقة لتغذية وإشراق بشرتك يومياً وإبراز جمالك الطبيعي.</p>
              </div>
              <div className="h-64 md:h-96 relative">
                <img 
                  src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80" 
                  alt="امرأة تعتني ببشرتها" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-white/10"></div>
              </div>
            </div>
          </div>
        )}

        {/* Products Section */}
        {activeSection === 'products' && (
          <div>
            <div className="mb-8">
              <div className="relative max-w-md mx-auto">
                <Search className="absolute right-3 top-3 text-rose-400" />
                <input 
                  type="text" 
                  placeholder="ابحث عن منتجك المفضل..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-10 py-3 rounded-2xl bg-white/80 border border-rose-200/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-300 shadow-sm text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-rose-100/80 flex flex-col justify-between hover:shadow-md transition">
                  <div>
                    <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-xl mb-4" />
                    <h3 className="font-bold text-lg text-rose-950">{product.name}</h3>
                    <p className="text-rose-600/70 text-sm mb-2 font-medium">{product.category}</p>
                    <p className="text-xl font-bold text-rose-900 mb-4">{product.price} ر.س</p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => addToCart(product)} 
                      className="flex-1 bg-rose-950 text-white py-2 rounded-xl text-sm font-medium hover:bg-rose-900 transition"
                    >
                      إضافة للسلة
                    </button>
                    <button 
                      onClick={() => toggleWishlist(product)} 
                      className={`p-2 rounded-xl border ${wishlist.some(item => item.id === product.id) ? 'bg-rose-100 border-rose-300 text-rose-500' : 'border-rose-200 bg-white/50 text-rose-700'}`}
                    >
                      <Heart className={wishlist.some(item => item.id === product.id) ? "fill-rose-500" : ""} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Wishlist Section */}
        {activeSection === 'wishlist' && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-rose-100">
            <h2 className="text-2xl font-bold mb-4 text-rose-950">قائمة الأمنيات</h2>
            {wishlist.length === 0 ? <p className="text-rose-500/80">القائمة فارغة.</p> : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {wishlist.map(product => (
                  <div key={product.id} className="border border-rose-100 bg-white/50 p-4 rounded-xl flex items-center gap-4">
                    <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div>
                      <h4 className="font-bold text-rose-950">{product.name}</h4>
                      <p className="text-sm text-rose-600">{product.price} ر.س</p>
                      <button onClick={() => addToCart(product)} className="mt-1 text-xs text-rose-700 font-bold hover:underline">نقل للسلة</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Cart Section */}
        {activeSection === 'cart' && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-rose-100">
            <h2 className="text-2xl font-bold mb-4 text-rose-950">سلة التسوق</h2>
            {cart.length === 0 ? <p className="text-rose-500/80">السلة فارغة.</p> : (
              <div>
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center py-4 border-b border-rose-100">
                    <div>
                      <h4 className="font-bold text-rose-950">{item.name}</h4>
                      <p className="text-sm text-rose-600">{item.price} ر.س × {item.quantity}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-rose-600 hover:text-rose-900 font-medium">إزالة</button>
                  </div>
                ))}
                <div className="mt-6 flex justify-between items-center text-xl font-bold text-rose-950 pt-4 border-t border-rose-100">
                  <span>الإجمالي:</span>
                  <span>{cart.reduce((sum, item) => sum + item.price * item.quantity, 0)} ر.س</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Reviews Section */}
        {activeSection === 'reviews' && (
          <div className="space-y-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-rose-100">
              <h2 className="text-2xl font-bold mb-4 text-rose-950">أضف تقييمك</h2>
              <form onSubmit={submitReview} className="space-y-4">
                <input 
                  type="text" 
                  placeholder="اسمك" 
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  className="w-full p-3 rounded-xl bg-white border border-rose-200 focus:ring-1 focus:ring-rose-400 focus:outline-none"
                  required
                />
                <textarea 
                  placeholder="رأيك في المنتج..." 
                  value={newReview.text}
                  onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                  className="w-full p-3 rounded-xl bg-white border border-rose-200 focus:ring-1 focus:ring-rose-400 focus:outline-none"
                  required
                />
                <div>
                  <label className="flex items-center gap-2 cursor-pointer text-rose-700 font-medium bg-rose-50 w-fit px-4 py-2 rounded-xl border border-rose-200">
                    <Camera /> إرفاق صورة للمنتج
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                  {newReview.photo && <img src={newReview.photo} alt="Preview" className="w-20 h-20 object-cover mt-2 rounded-lg border border-rose-200" />}
                </div>
                <button type="submit" className="bg-rose-950 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-rose-900 transition">نشر التقييم</button>
              </form>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-rose-100">
              <h2 className="text-2xl font-bold mb-6 text-rose-950">آراء العملاء</h2>
              <div className="space-y-6">
                {reviews.map(rev => (
                  <div key={rev.id} className="border-b border-rose-100 pb-6 last:border-0 last:pb-0">
                    <div className="flex items-center gap-1 text-amber-500 mb-2">
                      {[...Array(rev.rating)].map((_, i) => <Star key={i} className="fill-amber-500 w-4 h-4" />)}
                    </div>
                    <p className="text-rose-900 mb-2 leading-relaxed">{rev.text}</p>
                    {rev.photo && <img src={rev.photo} alt="Review" className="w-32 h-32 object-cover rounded-lg mb-2 border border-rose-100" />}
                    <p className="text-sm font-semibold text-rose-950">{rev.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* About Us Section */}
        {activeSection === 'about' && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-rose-100 text-center space-y-4">
            <h2 className="text-3xl font-bold text-rose-950">عن الملك لمستحضرات التجميل</h2>
            <p className="max-w-2xl mx-auto leading-relaxed text-rose-800/80">
              نحن نقدم أفضل منتجات التجميل والعناية بالبشرة بجودة عالية ومعايير عالمية، لتعزيز جمالك وثقتك يومياً. نلتزم باختيار المكونات الأفضل لعملائنا.
            </p>
          </div>
        )}

        {/* FAQ Section */}
        {activeSection === 'faq' && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-rose-100 space-y-4">
            <h2 className="text-2xl font-bold mb-6 text-rose-950">الأسئلة الشائعة</h2>
            {[
              { q: 'ما هي مدة التوصيل؟', a: 'يستغرق التوصيل عادةً من 3 إلى 5 أيام عمل.' },
              { q: 'هل يمكن استرجاع المنتجات؟', a: 'نعم، يمكن الاسترجاع خلال 7 أيام من الاستلام.' }
            ].map((faq, index) => (
              <div key={index} className="border border-rose-100 rounded-xl p-4 bg-white/50">
                <button onClick={() => setFaqOpen(faqOpen === index ? null : index)} className="w-full flex justify-between items-center font-bold text-right text-rose-950">
                  <span>{faq.q}</span>
                  <ChevronDown className="text-rose-600" />
                </button>
                {faqOpen === index && <p className="text-rose-700 mt-2">{faq.a}</p>}
              </div>
            ))}
          </div>
        )}

      </main>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/yournumber" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 bg-emerald-600 text-white p-4 rounded-full shadow-lg hover:bg-emerald-700 transition flex items-center justify-center"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}