const AddToCartButton = ({ onClick, productName }) => {
  return (
    <button
      className="add-to-cart-btn"
      onClick={() => onClick(productName)}
    >
      Add to Cart
    </button>
  );
};

export default AddToCartButton;
