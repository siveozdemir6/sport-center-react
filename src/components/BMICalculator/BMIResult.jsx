const BMIResult = ({ bmi, category }) => {
  if (!bmi) return null;

  return (
    <div className="bmi-result">
      <h3>Your BMI: <span className="bmi-value">{bmi}</span></h3>
      <p className="bmi-category">Category: {category}</p>
    </div>
  );
};

export default BMIResult;
