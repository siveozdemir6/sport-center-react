const ProductPrice = ({ originalPrice, salePrice }) => {
  return (
    <div className="product-price">
      <span className="original-price">${originalPrice}</span>
      <span className="sale-price">${salePrice}</span>
    </div>
  );
};

export default ProductPrice;
