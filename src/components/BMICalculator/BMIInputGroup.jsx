const BMIInputGroup = ({ label, id, value, onChange, placeholder, unit }) => {
  return (
    <div className="bmi-input-group">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrapper">
        <input
          type="number"
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          min="0"
        />
        <span className="unit">{unit}</span>
      </div>
    </div>
  );
};

export default BMIInputGroup;
