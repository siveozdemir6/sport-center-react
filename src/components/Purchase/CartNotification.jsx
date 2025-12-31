const CartNotification = ({ show, productName }) => {
  if (!show) return null;

  return (
    <div className={`cart-notification ${show ? 'show' : ''}`}>
      <span>Added "{productName}" to cart!</span>
    </div>
  );
};

export default CartNotification;
