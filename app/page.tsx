'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Heart, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  Check, 
  ArrowRight,
  Filter,
  Sparkles,
  Star
} from 'lucide-react';

export const dynamic = 'force-dynamic';

// --- TypeScript Interfaces ---
export interface Product {
  id: string;
  name: string;
  category: 'skincare' | 'makeup' | 'fragrance';
  price: number;
  image: string;
  description: string;
  rating: number;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

// --- Mock Data ---
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'سيروم الذهب والنضارة',
    category: 'skincare',
    price: 350,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
    description: 'سيروم فائق التركيز بخلاصة الذهب عيار 24 لترطيب وتفتيح البشرة بعمق.',
    rating: 4.8,
    featured: true,
  },
  {
    id: '2',
    name: 'عطر ليالي الشرق',
    category: 'fragrance',
    price: 550,
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=600&q=80',
    description: 'مزيج فاخر من العود والعنبر والمسك يدوم طويلاً.',
    rating: 4.9,
    featured: true,
  },
  {
    id: '3',
    name: 'أحمر شفاه مخملي - ملكي',
    category: 'makeup',
    price: 180,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80',
    description: 'تركيبة غنية غير جافة تضمن تغطية كاملة وثباتاً يدوم لساعات.',
    rating: 4.7,
  },
  {
    id: '4',
    name: 'كريم العين الليلي',
    category: 'skincare',
    price: 290,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80',
    description: 'يعالج الهالات السوداء والانتفاخات ويعيد الحيوية لمنطقة العين.',
    rating: 4.6,
  },
  {
    id: '5',
    name: 'مجموعة التوهج الملكي',
    category: 'makeup',
    price: 720,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    description: 'مجموعة متكاملة للمكياج اليومي والمناسبات مع حقيبة فاخرة.',
    rating: 5.0,
    featured: true,
  },
];

const CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'skincare', label: 'العناية بالبشرة' },
  { id: 'makeup', label: 'المكياج' },
  { id: 'fragrance', label: 'العطور' },
];

export default function KingCosmeticsStore() {
  const [isMounted, setIsMounted] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [step, setStep] = useState<'cart' | 'shipping' | 'payment'>('cart');
  
  // Checkout Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
  });

  // Ensure client-side mounting
  useEffect(() => {
    setIsMounted(true);
    // Load persisted data safely
    try {
      const savedCart = localStorage.getItem('king_cart');
      if (savedCart) setCart(JSON.parse(savedCart));
      
      const savedWishlist = localStorage.getItem('king_wishlist');
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch (e) {
      console.error('Failed to load storage', e);
    }
  }, []);

  // Save changes
  useEffect(() => {
    if (!isMounted) return;
    try {
      localStorage.setItem('king_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart', e);
    }
  }, [cart, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    try {
      localStorage.setItem('king_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error('Failed to save wishlist', e);
    }
  }, [wishlist, isMounted]);

  const showToast = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    showToast(`تمت إضافة ${product.name} إلى السلة`);
    setIsCartOpen(true);
    setStep('cart');
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast('تمت الإزالة من المفضلة');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('تمت الإضافة للمفضلة');
        return [...prev, productId];
      }
    });
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      showToast('يرجى تعبئة جميع الحقول المطلوبة');
      return;
    }
    showToast('تم استلام طلبك بنجاح! سيتم التواصل معك.');
    setCart([]);
    setIsCartOpen(false);
    setStep('cart');
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isMounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-900 text-stone-100">
        <div className="flex flex-col items-center gap-4">
          <Sparkles className="w-8 h-8 text-amber-500 animate-spin" />
          <p className="text-lg animate-pulse">جاري تحميل المتجر...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans" dir="rtl">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-stone-100 text-stone-900 px-6 py-4 rounded-xl shadow-2xl font-bold flex items-center gap-2 border border-stone-800 animate-in fade-in slide-in-from-bottom-5">
          <Check className="w-5 h-5 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-stone-950/80 backdrop-blur-md border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
              كينج كوزمتكس
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md hidden sm:block relative">
            <Search className="w-5 h-5 text-stone-500 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ابحث عن منتجاتك المفضلة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-900 border border-stone-800 rounded-xl py-2 pl-4 pr-10 text-sm focus:outline-none focus:border-amber-500/50 transition-colors"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => showToast(`لديك ${wishlist.length} منتجات في المفضلة`)}
              className="relative p-2.5 rounded-xl border border-stone-800 hover:bg-stone-900 transition-colors"
              title="المفضلة"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'text-amber-500 fill-amber-500' : 'text-stone-400'}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 bg-stone-100 text-stone-950 px-4 py-2.5 rounded-xl font-semibold hover:bg-amber-400 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>السلة</span>
              {cart.reduce((n, i) => n + i.quantity, 0) > 0 && (
                <span className="bg-stone-950 text-stone-100 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.reduce((n, i) => n + i.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="px-4 pb-3 sm:hidden">
          <div className="relative">
            <Search className="w-5 h-5 text-stone-500 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ابحث عن منتجاتك المفضلة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-900 border border-stone-800 rounded-xl py-2 pl-4 pr-10 text-sm focus:outline-none focus:border-amber-500/50"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Banner Section */}
        <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 border border-stone-800 p-6 sm:p-12 mb-12">
          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm font-semibold mb-4">
              <Sparkles className="w-4 h-4" />
              <span>مجموعة الشتاء الفاخرة</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-stone-100 leading-tight mb-4">
              تألقي بجمال ملكي لا يقاوم
            </h1>
            <p className="text-stone-400 text-base sm:text-lg mb-6">
              اكتشفي تشكيلتنا الحصرية من مستحضرات العناية بالبشرة والمكياج والعطور المصنوعة بأعلى جودة.
            </p>
          </div>
        </section>

        {/* Filter Section */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-stone-950'
                  : 'bg-stone-900 text-stone-400 border border-stone-800 hover:bg-stone-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-stone-900/50 border border-stone-800 rounded-2xl overflow-hidden flex flex-col hover:border-stone-700 transition-all group"
            >
              {/* Image Container */}
              <div
                className="relative aspect-square overflow-hidden cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(product.id);
                  }}
                  className="absolute top-3 left-3 p-2 rounded-full bg-stone-950/80 backdrop-blur-md border border-stone-800 hover:scale-110 transition-transform"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      wishlist.includes(product.id)
                        ? 'text-amber-500 fill-amber-500'
                        : 'text-stone-300'
                    }`}
                  />
                </button>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      {product.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <span>{product.rating}</span>
                    </div>
                  </div>

                  <h3
                    className="text-lg font-bold text-stone-100 mb-2 cursor-pointer hover:text-amber-400 transition-colors"
                    onClick={() => setSelectedProduct(product)}
                  >
                    {product.name}
                  </h3>

                  <p className="text-stone-400 text-sm line-clamp-2 mb-4">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-stone-800/80">
                  <span className="text-xl font-bold text-stone-100">
                    {product.price} ر.س
                  </span>

                  <button
                    onClick={() => addToCart(product)}
                    className="flex items-center gap-2 bg-stone-100 hover:bg-amber-400 text-stone-950 font-semibold px-4 py-2.5 rounded-xl transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>إضافة</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 text-stone-500">
            <p className="text-lg">لا توجد منتجات مطابقة لبحثك.</p>
          </div>
        )}
      </main>

      {/* Cart & Checkout Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="fixed inset-0 bg-stone-950/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />
          
          <div className="fixed inset-y-0 left-0 max-w-full flex pr-10">
            <div className="w-screen max-w-md bg-stone-900 border-l border-stone-800 flex flex-col justify-between">
              
              {/* Header */}
              <div className="p-6 border-b border-stone-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-amber-500" />
                  <h2 className="text-xl font-bold text-stone-100">
                    {step === 'cart' && 'سلة التسوق'}
                    {step === 'shipping' && 'معلومات التوصيل'}
                    {step === 'payment' && 'ملخص الطلب والدفع'}
                  </h2>
                </div>
                
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6">
                
                {/* Cart Step */}
                {step === 'cart' && (
                  cart.length === 0 ? (
                    <div className="text-center py-16 text-stone-500">
                      <p>سلتك فارغة حالياً.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-4 bg-stone-950/50 p-4 rounded-xl border border-stone-800"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1 flex flex-col justify-between">
                            <h4 className="font-bold text-stone-100">{item.name}</h4>
                            <span className="text-sm font-semibold text-amber-500">
                              {item.price * item.quantity} ر.س
                            </span>

                            <div className="flex items-center justify-between mt-2">
                              {/* Quantity Controls */}
                              <div className="flex items-center gap-2 bg-stone-900 border border-stone-800 rounded-lg p-1">
                                <button
                                  onClick={() => updateQuantity(item.id, -1)}
                                  className="p-1 text-stone-400 hover:text-stone-100"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="px-2 text-sm font-semibold">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.id, 1)}
                                  className="p-1 text-stone-400 hover:text-stone-100"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-500 hover:text-red-400"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                )}

                {/* Shipping Step */}
                {step === 'shipping' && (
                  <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-400 mb-2">الاسم الكامل</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-sm focus:outline-none focus:border-amber-500"
                        placeholder="أدخل اسمك الكريم"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-400 mb-2">رقم الهاتف</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-sm focus:outline-none focus:border-amber-500"
                        placeholder="05xxxxxxxx"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-400 mb-2">المدينة</label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-sm focus:outline-none focus:border-amber-500"
                        placeholder="الرياض / جدة / الدمام"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-400 mb-2">العنوان التفصيلي</label>
                      <textarea
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-sm focus:outline-none focus:border-amber-500"
                        rows={3}
                        placeholder="الحي، الشارع، رقم المبنى"
                      />
                    </div>
                  </form>
                )}

                {/* Payment Step */}
                {step === 'payment' && (
                  <div className="space-y-6">
                    <div className="p-4 rounded-xl bg-stone-950 border border-stone-800">
                      <h4 className="text-sm font-bold text-stone-100 mb-3">تفاصيل الطلب</h4>
                      <div className="space-y-2 text-sm text-stone-400">
                        <div className="flex justify-between">
                          <span>المنتجات:</span>
                          <span className="font-semibold text-stone-200">{cartTotal} ر.س</span>
                        </div>
                        <div className="flex justify-between">
                          <span>التوصيل:</span>
                          <span className="font-semibold text-emerald-500">مجاني</span>
                        </div>
                        <div className="border-t border-stone-800 pt-2 flex justify-between text-base font-bold text-stone-100">
                          <span>الإجمالي:</span>
                          <span className="text-amber-500">{cartTotal} ر.س</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-stone-950 border border-stone-800">
                      <h4 className="text-sm font-bold text-stone-100 mb-3">طريقة الدفع</h4>
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-stone-900 border border-stone-800 text-sm">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                        <span>الدفع عند الاستلام</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Footer */}
              <div className="p-6 border-t border-stone-800 bg-stone-950/50">
                {step === 'cart' && (
                  <div className="space-y-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span className="text-stone-400">الإجمالي:</span>
                      <span className="text-amber-500">{cartTotal} ر.س</span>
                    </div>

                    <button
                      disabled={cart.length === 0}
                      onClick={() => setStep('shipping')}
                      className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      <span>إتمام الطلب</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {step === 'shipping' && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => setStep('cart')}
                      className="flex-1 py-3 rounded-xl border border-stone-800 text-stone-400 hover:text-stone-100 font-semibold transition-colors"
                    >
                      السابق
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      className="flex-1 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold transition-colors"
                    >
                      التالي
                    </button>
                  </div>
                )}

                {step === 'payment' && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => setStep('shipping')}
                      className="flex-1 py-3 rounded-xl border border-stone-800 text-stone-400 hover:text-stone-100 font-semibold transition-colors"
                    >
                      السابق
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors"
                    >
                      تأكيد ودفع الطلب
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Product Quick View Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          />

          <div className="relative z-10 w-full max-w-2xl bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col sm:flex-row">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full sm:w-1/2 h-64 sm:h-auto object-cover"
            />

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="self-end p-1.5 text-stone-400 hover:text-stone-100"
                >
                  <X className="w-5 h-5" />
                </button>

                <h3 className="text-2xl font-bold text-stone-100 mb-2">{selectedProduct.name}</h3>
                <div className="text-2xl font-bold text-amber-500 mb-4">{selectedProduct.price} ر.س</div>
                <p className="text-stone-400 text-sm leading-relaxed mb-6">{selectedProduct.description}</p>
              </div>

              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
                className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>إضافة إلى السلة</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}