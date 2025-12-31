const SuccessMessage = ({ show }) => {
  if (!show) return null;

  return (
    <div className={`success-message ${show ? 'show' : ''}`}>
      <h3>Registration Successful!</h3>
      <p>Welcome to Sport Center! We're excited to have you join our community.</p>
    </div>
  );
};

export default SuccessMessage;
