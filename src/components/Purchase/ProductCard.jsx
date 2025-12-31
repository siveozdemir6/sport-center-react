import ProductImage from './ProductImage';
import ProductPrice from './ProductPrice';
import AddToCartButton from './AddToCartButton';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <ProductImage src={product.image} alt={product.name} />
      <h3 className="product-name">{product.name}</h3>
      <ProductPrice
        originalPrice={product.originalPrice}
        salePrice={product.salePrice}
      />
      <AddToCartButton onClick={onAddToCart} productName={product.name} />
    </div>
  );
};

export default ProductCard;
