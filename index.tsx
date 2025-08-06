import React, { useState, useMemo } from 'react';
import ReactDOM from 'react-dom/client';
import { products, categories } from './products';

// --- TYPE DEFINITIONS ---
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
}

interface CartItem extends Product {
  quantity: number;
}

// --- HELPER FUNCTIONS ---
const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', minimumFractionDigits: 0 }).format(price);
};

// --- COMPONENTS ---

// Image Carousel for Product Details
const ImageCarousel: React.FC<{ images: string[], productName: string }> = ({ images, productName }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const isFirstImage = currentIndex === 0;
    const newIndex = isFirstImage ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastImage = currentIndex === images.length - 1;
    const newIndex = isLastImage ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  if (!images || images.length === 0) {
    return <div className="carousel-image-placeholder">No Image</div>;
  }

  return (
    <div className="carousel">
      {images.length > 1 && <button onClick={goToPrevious} className="carousel-button prev" aria-label="Предыдущее фото">‹</button>}
      <img src={images[currentIndex]} alt={`${productName} - фото ${currentIndex + 1}`} className="carousel-image" />
      {images.length > 1 && <button onClick={goToNext} className="carousel-button next" aria-label="Следующее фото">›</button>}
    </div>
  );
};

// Product Detail Modal
const ProductDetailModal: React.FC<{ product: Product; onClose: () => void; onAddToCart: (product: Product) => void; }> = ({ product, onClose, onAddToCart }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="close-button" aria-label="Закрыть">×</button>
        <ImageCarousel images={product.images} productName={product.name} />
        <h2 className="product-detail-name">{product.name}</h2>
        <p className="product-detail-price">{formatPrice(product.price)}</p>
        <p className="product-detail-description">{product.description}</p>
        <button className="add-to-cart-button" onClick={() => { onAddToCart(product); onClose(); }}>Добавить в сокровищницу</button>
      </div>
    </div>
  );
};

// Cart (Treasury) Modal
const CartModal: React.FC<{ isOpen: boolean; onClose: () => void; cartItems: CartItem[]; onRemoveFromCart: (id: number) => void; onClearCart: () => void; }> = ({ isOpen, onClose, cartItems, onRemoveFromCart, onClearCart }) => {
  const [formData, setFormData] = useState({ name: '', contact: '' });
  const [status, setStatus] = useState('');
  
  const formSpreeEndpoint = "https://formspree.io/f/mpwlynze";

  const total = useMemo(() => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0), [cartItems]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Отправка...');
    
    const orderDetails = cartItems.map(item => `${item.name} (x${item.quantity}) - ${formatPrice(item.price * item.quantity)}`).join('\n');
    const fullMessage = `
      Новый заказ!
      
      Клиент: ${formData.name}
      Контакт: ${formData.contact}

      Состав заказа:
      ${orderDetails}

      Итого: ${formatPrice(total)}
    `;

    try {
      const response = await fetch(formSpreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: formData.name,
            contact: formData.contact,
            message: fullMessage,
        }),
      });

      if (response.ok) {
        setStatus('Спасибо за ваш заказ! Менеджер скоро свяжется с вами.');
        setTimeout(() => {
            onClearCart();
            onClose();
            setStatus('');
        }, 3000);
      } else {
        throw new Error('Network response was not ok.');
      }
    } catch (error) {
      setStatus('Произошла ошибка при отправке. Пожалуйста, попробуйте снова.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="close-button" aria-label="Закрыть">×</button>
        <h2 className="cart-title">Сокровищница</h2>
        {status ? <p className="order-status">{status}</p> : (
          <>
            {cartItems.length === 0 ? (
              <p className="empty-cart-message">Ваша сокровищница пуста.</p>
            ) : (
              <>
                <div className="cart-items-list">
                  {cartItems.map(item => (
                    <div key={item.id} className="cart-item">
                      <img src={item.images[0]} alt={item.name} />
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <p className="cart-item-price">{formatPrice(item.price)}</p>
                         <button onClick={() => onRemoveFromCart(item.id)} className="cart-item-remove">Удалить</button>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="cart-total">Итого: {formatPrice(total)}</p>
                <form className="cart-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Ваше имя</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact">Телефон или Email</label>
                        <input type="text" id="contact" name="contact" value={formData.contact} onChange={handleInputChange} required />
                    </div>
                    <button type="submit" className="order-button" disabled={!formData.name || !formData.contact}>Оформить заказ</button>
                </form>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Все');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Все') return products;
    return products.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        // In this simple version, we don't increment quantity, just add new items.
        // For a full cart, you'd update quantity here.
        return prevItems;
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId: number) => {
      setCartItems(prev => prev.filter(item => item.id !== productId));
  };
  
  const handleClearCart = () => {
      setCartItems([]);
  }

  const cartItemCount = cartItems.length;

  return (
    <>
      <header className="app-header">
        <h1 className="shop-title">Гуапэ</h1>
        <button className="cart-button" onClick={() => setIsCartOpen(true)} aria-label={`Открыть сокровищницу, ${cartItemCount} товаров`}>
          Сокровищница
          {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
        </button>
      </header>

      <nav className="category-filters">
        <button onClick={() => setActiveCategory('Все')} className={activeCategory === 'Все' ? 'active' : ''}>Все</button>
        {categories.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)} className={activeCategory === cat ? 'active' : ''}>
            {cat}
          </button>
        ))}
      </nav>

      <main className="product-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card" onClick={() => setSelectedProduct(product)} role="button" tabIndex={0}>
            <img src={product.images[0]} alt={product.name} loading="lazy" />
            <div className="product-card-info">
              <h3>{product.name}</h3>
              <p>{formatPrice(product.price)}</p>
            </div>
          </div>
        ))}
      </main>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
