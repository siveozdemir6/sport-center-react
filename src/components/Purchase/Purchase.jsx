import { useState } from 'react';
import ProductCard from './ProductCard';
import CartNotification from './CartNotification';
import './Purchase.css';

import purchase1 from '../../assets/images/purchase1.jpg';
import purchase2 from '../../assets/images/purchase2.jpg';
import purchase3 from '../../assets/images/purchase3.jpg';
import purchase4 from '../../assets/images/purchase4.jpg';

const productsData = [
  {
    id: 1,
    name: 'Kettlebell 5kg',
    originalPrice: '89.99',
    salePrice: '59.99',
    image: purchase1
  },
  {
    id: 2,
    name: 'Treadmill',
    originalPrice: '899.99',
    salePrice: '599.99',
    image: purchase2
  },
  {
    id: 3,
    name: 'Adjustable Dumbbell',
    originalPrice: '89.99',
    salePrice: '59.99',
    image: purchase3
  },
  {
    id: 4,
    name: 'Kettlebell 3kg',
    originalPrice: '89.99',
    salePrice: '59.99',
    image: purchase4
  }
];

const Purchase = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [addedProduct, setAddedProduct] = useState('');

  const handleAddToCart = (productName) => {
    setAddedProduct(productName);
    setShowNotification(true);

    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  return (
    <section className="purchase">
      <div className="container">
        <h2 className="section-title">Our Products</h2>
        <p className="section-description">
          Get the best fitness equipment at unbeatable prices
        </p>
        <div className="products-grid">
          {productsData.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
      <CartNotification show={showNotification} productName={addedProduct} />
    </section>
  );
};

export default Purchase;
