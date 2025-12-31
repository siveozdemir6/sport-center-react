import BMIInputGroup from './BMIInputGroup';

const BMIForm = ({ height, weight, onHeightChange, onWeightChange, onCalculate }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculate();
  };

  return (
    <form className="bmi-form" onSubmit={handleSubmit}>
      <BMIInputGroup
        label="Height"
        id="height"
        value={height}
        onChange={onHeightChange}
        placeholder="Enter height"
        unit="cm"
      />
      <BMIInputGroup
        label="Weight"
        id="weight"
        value={weight}
        onChange={onWeightChange}
        placeholder="Enter weight"
        unit="kg"
      />
      <button type="submit" className="bmi-calculate-btn">
        Calculate BMI
      </button>
    </form>
  );
};

export default BMIForm;
