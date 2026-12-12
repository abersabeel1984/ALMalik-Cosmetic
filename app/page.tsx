'use client';

import React, { useState, useEffect } from 'react';

import {
  ShoppingBag,
  Heart,
  Star,
  Trash,
  Plus,
  Minus,
  Search,
  Sparkles,
  ShieldCheck,
  Truck,
  ArrowRight,
  CheckCircle2,
  X,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types ---

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  description: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

interface OrderDetails {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: 'cod' | 'card';
}

// --- Wix Headless / API Integration Mock Configuration ---

// Note: Replace these with your actual Wix Headless API credentials
// For dynamic fetching, we use the Wix REST API or Headless SDK
const WIX_API_URL = 'https://www.wixapis.com/stores/v1/products/query';
const WIX_CLIENT_ID = 'YOUR_WIX_CLIENT_ID';

export default function KingCosmeticsStore() {
  // --- State Management ---
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // UI States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [isScrolled, setIsScrolled] = useState(false);

  // Cart & Wishlist
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Modals & Flows
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  // Reviews
  const [reviews, setReviews] = useState<Review[]>([
    { id: '1', userName: 'سارة العتيبي', rating: 5, comment: 'الكريم ممتاز جداً وترطيبه عالي، أنصح فيه لبشرتي الجافة.', date: 'قبل يومين' },
    { id: '2', userName: 'نورة الحربي', rating: 4, comment: 'الريحة خيالية والتوصيل كان سريع.', date: 'قبل أسبوع' }
  ]);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  // Customer Form State
  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    customerName: '',
    email: '',
    phone: '',
    address: '',
    city: 'الرياض',
    paymentMethod: 'cod'
  });

  // --- Effects ---

  // Handle Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync Cart with LocalStorage on Client
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('kg_cart');
      if (savedCart) setCart(JSON.parse(savedCart));
      
      const savedWishlist = localStorage.getItem('kg_wishlist');
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch (e) {
      console.error('Failed to load storage', e);
    }
  }, []);

  // Save Cart & Wishlist
  useEffect(() => {
    try {
      localStorage.setItem('kg_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('kg_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  // Fetch Products Dynamically from Wix
  useEffect(() => {
    const fetchProductsFromWix = async () => {
      setLoading(true);
      setError(null);
      try {
        // Option A: Real Wix API Call (Requires configuring your Headless API)
        /*
        const response = await fetch(WIX_API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': WIX_CLIENT_ID
          },
          body: JSON.stringify({
            query: {
              filter: {},
              paging: { limit: 50, offset: 0 }
            }
          })
        });
        const data = await response.json();
        
        // Map Wix structure to internal Product interface
        const mappedProducts: Product[] = data.products.map((item: any) => ({
          id: item.id,
          name: item.name,
          price: item.price.price,
          category: item.ribbon || 'عناية',
          image: item.media.mainMedia.image.url,
          rating: 4.8,
          reviewCount: 24,
          description: item.description.replace(/<[^>]*>?/gm, '')
        }));
        setProducts(mappedProducts);
        */

        // Option B: Fallback / Mock Data representing Wix Catalog structure
        // This ensures the application is completely functional out of the box
        await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate network
        
        const fallbackProducts: Product[] = [
          {
            id: '1',
            name: 'كريم الترطيب الملكي',
            price: 150,
            category: 'عناية بالبشرة',
            badge: 'الأكثر مبيعاً',
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
            rating: 4.9,
            reviewCount: 42,
            description: 'تركيبة غنية بحمض الهيالورونيك وخلاصة اللؤلؤ الطبيعي لتجديد البشرة بعمق ومنحها إشراقة ملكية تدوم طويلاً.'
          },
          {
            id: '2',
            name: 'سيروم فيتامين سي',
            price: 200,
            category: 'عناية بالبشرة',
            badge: 'جديد',
            image: 'https://images.unsplash.com/photo-1620917754739-cb0bc8585dca?auto=format&fit=crop&w=800&q=80',
            rating: 4.8,
            reviewCount: 31,
            description: 'سيروم مركز مضاد للأكسدة، يعمل على توحيد لون البشرة وتحفيز الكولاجين لنضارة فورية.'
          },
          {
            id: '3',
            name: 'أحمر شفاه مخملي',
            price: 90,
            category: 'مكياج',
            image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80',
            rating: 4.7,
            reviewCount: 19,
            description: 'لون غني وثابت بلمسة مطفية مخملية لا تسبب جفاف الشفاه، غني بزبدة الشيا وزيت الأرغان.'
          },
          {
            id: '4',
            name: 'عطر العود الفاخر',
            price: 350,
            category: 'عطور',
            badge: 'إصدار خاص',
            image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
            rating: 5.0,
            reviewCount: 56,
            description: 'مزيج شرقي ساحر يجمع بين العود الكمبودي النادر ولمسات العنبر الدافئ والورد الطائفي.'
          },
          {
            id: '5',
            name: 'غسول الوجه المنعش',
            price: 110,
            category: 'عناية بالبشرة',
            image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
            rating: 4.6,
            reviewCount: 28,
            description: 'جل منظف لطيف يزيل الأوساخ والشوائب ويحافظ على التوازن الطبيعي للبشرة دون تهيج.'
          },
          {
            id: '6',
            name: 'باليت ظلال العيون',
            price: 180,
            category: 'مكياج',
            badge: 'عرض حصري',
            image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
            rating: 4.9,
            reviewCount: 15,
            description: '16 لوناً متنوعاً بين المطفي واللامع بتركيبة سهلة الدمج وثبات عالي طوال اليوم.'
          }
        ];

        setProducts(fallbackProducts);
      } catch (err) {
        setError('تعذر تحميل المنتجات. يرجى التحقق من اتصال الإنترنت.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProductsFromWix();
  }, []);

  // --- Handlers ---

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const incrementQuantity = (id: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrementQuantity = (id: string) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 250 || subtotal === 0 ? 0 : 30;
  const total = subtotal + shipping;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate Order API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderSuccess(true);
      setCart([]);
      localStorage.removeItem('kg_cart');
    }, 1500);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;

    const newRev: Review = {
      id: Date.now().toString(),
      userName: 'عميل مميز',
      rating: newReviewRating,
      comment: newReviewText,
      date: 'الآن'
    };

    setReviews((prev) => [newRev, ...prev]);
    setNewReviewText('');
  };

  // --- Filter Logic ---
  const categories = ['الكل', 'عناية بالبشرة', 'مكياج', 'عطور'];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'الكل' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1E1B18] font-sans selection:bg-[#F3E5D8]">
      
      {/* Top Notification Banner */}
      <div className="bg-[#1E1B18] text-[#FDFBF7] text-xs py-2 px-4 text-center flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 text-[#C19A6B]" />
        <span>توصيل مجاني للطلبات فوق 250 ر.س - تغليف هدايا فاخر مع كل طلب</span>
      </div>

      {/* Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FDFBF7]/90 backdrop-blur-md shadow-sm py-4'
            : 'bg-[#FDFBF7] py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 rounded-full bg-[#1E1B18] flex items-center justify-center text-[#FDFBF7] font-bold text-sm">
              K
            </div>
            <span className="text-xl font-bold tracking-wider text-[#1E1B18]">
              كينغ كوزمتكس
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Search Input */}
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="ابحث عن منتجات الجمال..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-4 pr-10 py-2 w-64 text-sm rounded-xl bg-white border border-gray-200 focus:border-[#1E1B18] focus:outline-none transition-all placeholder:text-gray-400"
              />
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => {
                const wishProducts = products.filter(p => wishlist.includes(p.id));
                // Just toggle quick modal or scroll to view
              }}
              className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="المفضلة"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-[#C19A6B] text-[#C19A6B]' : 'text-gray-700'}`} />
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 bg-[#1E1B18] text-[#FDFBF7] px-4 py-2 rounded-full hover:bg-black transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-sm">السلة</span>
              {cart.reduce((sum, item) => sum + item.quantity, 0) > 0 && (
                <span className="bg-[#C19A6B] text-[#1E1B18] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden px-4 mt-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="ابحث عن منتجات الجمال..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-4 pr-10 py-2 w-full text-sm rounded-xl bg-white border border-gray-200 focus:outline-none"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Hero Section */}
        <section className="relative rounded-3xl overflow-hidden mb-12 bg-[#F3E5D8] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="md:w-1/2 space-y-4 z-10 text-center md:text-right">
            <span className="inline-block px-3 py-1 bg-white/60 backdrop-blur-md rounded-full text-xs font-semibold tracking-wider uppercase text-[#1E1B18]">
              مجموعتنا الجديدة
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-[#1E1B18] leading-tight">
              سحر العناية الفائقة ببشرتك
            </h1>
            <p className="text-[#59524C] text-base md:text-lg max-w-lg">
              اكتشفي سحر الطبيعة الفاخرة بتركيبات متطورة تمنح بشرتك نضارة لا تُقاوم.
            </p>
            <div className="pt-2">
              <a
                href="#products"
                className="inline-flex items-center gap-2 bg-[#1E1B18] text-[#FDFBF7] px-6 py-3 rounded-full text-sm font-semibold hover:bg-black transition-all shadow-md hover:scale-105"
              >
                تسوقي الآن
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="md:w-1/2 relative w-full h-64 md:h-96">
            <img
              src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80"
              alt="منتجات تجميل ملكية"
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />
          </div>
        </section>

        {/* Features Bar */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <Truck className="w-8 h-8 text-[#C19A6B] flex-shrink-0" />
            <div>
              <h3 className="font-bold text-[#1E1B18]">توصيل سريع</h3>
              <p className="text-sm text-gray-500">شحن سريع وموثوق لجميع مناطق المملكة</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <ShieldCheck className="w-8 h-8 text-[#C19A6B] flex-shrink-0" />
            <div>
              <h3 className="font-bold text-[#1E1B18]">جودة مضمونة</h3>
              <p className="text-sm text-gray-500">منتجات أصلية 100% بمعايير عالمية</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <Sparkles className="w-8 h-8 text-[#C19A6B] flex-shrink-0" />
            <div>
              <h3 className="font-bold text-[#1E1B18]">تغليف هدايا</h3>
              <p className="text-sm text-gray-500">تغليف أنيق ومناسب للإهداء</p>
            </div>
          </div>
        </section>

        {/* Product Catalog Section */}
        <section id="products" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#1E1B18]">منتجاتنا المختارة</h2>
              <p className="text-sm text-gray-500 mt-1">تصفحي أحدث منتجات العناية والمكياج</p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#1E1B18] text-white shadow-sm'
                      : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Loading States */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 bg-gray-100 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
              <p className="text-red-500">{error}</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
              <p className="text-gray-500">لا توجد منتجات مطابقة لبحثك</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => {
                const isFavorite = wishlist.includes(product.id);
                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => setSelectedProduct(product)}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100/80 hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
                  >
                    <div>
                      {/* Product Image */}
                      <div className="relative h-72 overflow-hidden bg-gray-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {product.badge && (
                          <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-[#1E1B18] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                            {product.badge}
                          </span>
                        )}
                        <button
                          onClick={(e) => toggleWishlist(product.id, e)}
                          className={`absolute top-4 left-4 p-2 rounded-full bg-white/90 backdrop-blur-md shadow-sm transition-colors`}
                          aria-label="تفضيل"
                        >
                          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#C19A6B] text-[#C19A6B]' : 'text-gray-600'}`} />
                        </button>
                      </div>

                      {/* Info */}
                      <div className="p-5">
                        <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                          <span>{product.category}</span>
                          <div className="flex items-center gap-1 text-[#C19A6B]">
                            <Star className="w-3.5 h-3.5 fill-[#C19A6B]" />
                            <span>{product.rating}</span>
                          </div>
                        </div>

                        <h3 className="font-bold text-lg text-[#1E1B18] group-hover:text-[#C19A6B] transition-colors">
                          {product.name}
                        </h3>

                        <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    {/* Price & Add to Cart */}
                    <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <span className="text-xl font-bold text-[#1E1B18]">
                          {product.price}
                        </span>
                        <span className="text-xs text-gray-400 mr-1">ر.س</span>
                      </div>

                      <button
                        onClick={(e) => addToCart(product, e)}
                        className="bg-[#1E1B18] text-[#FDFBF7] px-4 py-2 rounded-xl text-xs font-semibold hover:bg-[#C19A6B] hover:text-[#1E1B18] transition-all flex items-center gap-2 shadow-sm"
                      >
                        <Plus className="w-4 h-4" />
                        <span>إضافة للسلة</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>

        {/* Customer Reviews Section */}
        <section className="mt-24 pt-12 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-[#1E1B18] mb-8">آراء عملائنا</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-bold text-lg">شاركينا تجربتك</h3>
              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">التقييم</label>
                  <select
                    value={newReviewRating}
                    onChange={(e) => setNewReviewRating(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-sm"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (ممتاز)</option>
                    <option value={4}>⭐⭐⭐⭐ (جيد جداً)</option>
                    <option value={3}>⭐⭐⭐ (متوسط)</option>
                  </select>
                </div>
                <div>
                  <textarea
                    rows={3}
                    placeholder="اكتبي رأيك في المنتج..."
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1E1B18]"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#1E1B18] text-[#FDFBF7] px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-black transition-colors"
                >
                  إرسال التقييم
                </button>
              </form>
            </div>

            <div className="space-y-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{rev.userName}</span>
                    <div className="flex gap-1 text-[#C19A6B]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#C19A6B]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{rev.comment}</p>
                  <span className="text-xs text-gray-400 block">{rev.date}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#1E1B18] text-white flex items-center justify-center text-xs font-bold">
              K
            </div>
            <span className="font-bold text-[#1E1B18]">كينغ كوزمتكس</span>
          </div>
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} كينغ كوزمتكس. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <div className="md:w-1/2 h-64 md:h-auto bg-gray-100 relative">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:w-1/2 p-8 flex flex-col justify-between">
                <div>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="float-left p-1 text-gray-400 hover:text-black"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <span className="text-xs text-gray-400 uppercase tracking-wider">
                    {selectedProduct.category}
                  </span>
                  <h3 className="text-2xl font-bold text-[#1E1B18] mt-1">
                    {selectedProduct.name}
                  </h3>
                  <div className="flex items-center gap-1 text-[#C19A6B] my-2">
                    <Star className="w-4 h-4 fill-[#C19A6B]" />
                    <span className="text-sm">{selectedProduct.rating}</span>
                    <span className="text-xs text-gray-400">({selectedProduct.reviewCount})</span>
                  </div>
                  <p className="text-gray-600 text-sm mt-4 leading-relaxed">
                    {selectedProduct.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-[#1E1B18]">
                      {selectedProduct.price}
                    </span>
                    <span className="text-xs text-gray-400 mr-1">ر.س</span>
                  </div>
                  <button
                    onClick={(e) => {
                      addToCart(selectedProduct, e);
                      setSelectedProduct(null);
                    }}
                    className="bg-[#1E1B18] text-[#FDFBF7] px-6 py-3 rounded-xl text-sm font-semibold hover:bg-black transition-colors"
                  >
                    أضف إلى السلة
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Cart & Checkout */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={() => {
              setIsCartOpen(false);
              setCheckoutStep(1);
            }}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="fixed left-0 top-0 bottom-0 max-w-md w-full bg-white shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              {/* Cart Header */}
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#1E1B18]">
                  {orderSuccess ? 'تم الطلب بنجاح' : checkoutStep === 2 ? 'إتمام الطلب' : 'سلة التسوق'}
                </h2>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setCheckoutStep(1);
                    setOrderSuccess(false);
                  }}
                  className="p-2 text-gray-400 hover:text-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Body */}
              <div className="p-6 flex-1 overflow-y-auto">
                {orderSuccess ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <CheckCircle2 className="w-16 h-16 text-green-500" />
                    <h3 className="text-2xl font-bold text-[#1E1B18]">شكراً لطلبك</h3>
                    <p className="text-gray-500 text-sm">
                      تم استلام طلبك بنجاح وسنقوم بالتواصل معك لتأكيد الشحن.
                    </p>
                    <button
                      onClick={() => {
                        setOrderSuccess(false);
                        setIsCartOpen(false);
                      }}
                      className="bg-[#1E1B18] text-[#FDFBF7] px-6 py-3 rounded-xl text-sm font-semibold"
                    >
                      متابعة التسوق
                    </button>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <ShoppingBag className="w-16 h-16 text-gray-300" />
                    <p className="text-gray-500 font-medium">سلة التسوق فارغة</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="text-sm font-semibold text-[#1E1B18] underline"
                    >
                      تصفحي المنتجات
                    </button>
                  </div>
                ) : checkoutStep === 1 ? (
                  /* Cart Items */
                  <div className="space-y-6">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4 items-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover bg-gray-100"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm text-[#1E1B18] truncate">
                            {item.name}
                          </h4>
                          <span className="text-xs text-gray-400">
                            {item.price} ر.س
                          </span>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => decrementQuantity(item.id)}
                              className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-semibold w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => incrementQuantity(item.id)}
                              className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Checkout Form */
                  <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">الاسم الكامل</label>
                      <input
                        type="text"
                        required
                        value={orderDetails.customerName}
                        onChange={(e) => setOrderDetails({...orderDetails, customerName: e.target.value})}
                        className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1E1B18]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">البريد الإلكتروني</label>
                        <input
                          type="email"
                          required
                          value={orderDetails.email}
                          onChange={(e) => setOrderDetails({...orderDetails, email: e.target.value})}
                          className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1E1B18]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">رقم الهاتف</label>
                        <input
                          type="tel"
                          required
                          value={orderDetails.phone}
                          onChange={(e) => setOrderDetails({...orderDetails, phone: e.target.value})}
                          className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1E1B18]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">العنوان</label>
                      <input
                        type="text"
                        required
                        value={orderDetails.address}
                        onChange={(e) => setOrderDetails({...orderDetails, address: e.target.value})}
                        className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1E1B18]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">المدينة</label>
                        <input
                          type="text"
                          required
                          value={orderDetails.city}
                          onChange={(e) => setOrderDetails({...orderDetails, city: e.target.value})}
                          className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1E1B18]"
                        />
                      </div>
                    </div>
                    <div className="pt-4 border-t border-gray-100">
                      <span className="block text-xs text-gray-500 mb-2">طريقة الدفع</span>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="radio"
                            name="payment"
                            value="cod"
                            checked={orderDetails.paymentMethod === 'cod'}
                            onChange={() => setOrderDetails({...orderDetails, paymentMethod: 'cod'})}
                          />
                          الدفع عند الاستلام
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="radio"
                            name="payment"
                            value="card"
                            checked={orderDetails.paymentMethod === 'card'}
                            onChange={() => setOrderDetails({...orderDetails, paymentMethod: 'card'})}
                          />
                          بطاقة ائتمانية
                        </label>
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-[#1E1B18] text-[#FDFBF7] rounded-xl font-bold text-sm hover:bg-black transition-colors disabled:opacity-50"
                    >
                      {isSubmitting ? 'جاري المعالجة...' : 'تأكيد الطلب'}
                    </button>
                  </form>
                )}
              </div>

              {/* Cart Footer */}
              {!orderSuccess && cart.length > 0 && (
                <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">المجموع الفرعي</span>
                    <span className="font-bold">{subtotal} ر.س</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">الشحن</span>
                    <span className="font-bold">
                      {shipping === 0 ? 'مجاني' : `${shipping} ر.س`}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
                    <span>الإجمالي</span>
                    <span>{total} ر.س</span>
                  </div>

                  {checkoutStep === 1 ? (
                    <button
                      onClick={() => setCheckoutStep(2)}
                      className="w-full py-4 bg-[#1E1B18] text-[#FDFBF7] rounded-xl font-bold text-sm hover:bg-black transition-colors"
                    >
                      إتمام الطلب
                    </button>
                  ) : (
                    <button
                      onClick={() => setCheckoutStep(1)}
                      className="w-full py-3 bg-white text-gray-700 border border-gray-200 rounded-xl font-semibold text-sm hover:bg-gray-50"
                    >
                      العودة للسلة
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}