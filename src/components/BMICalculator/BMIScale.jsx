import bmiIndexImg from '../../assets/images/bmi-index.jpg';

const BMIScale = ({ indicatorPosition }) => {
  return (
    <div className="bmi-scale">
      <img src={bmiIndexImg} alt="BMI Scale" />
      <div
        className="bmi-indicator"
        style={{ left: `${indicatorPosition}%` }}
      >
        <div className="indicator-triangle"></div>
      </div>
    </div>
  );
};

export default BMIScale;
