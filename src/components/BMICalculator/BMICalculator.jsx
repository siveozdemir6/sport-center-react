import { useState } from 'react';
import BMIForm from './BMIForm';
import BMIScale from './BMIScale';
import BMIResult from './BMIResult';
import './BMICalculator.css';

const BMICalculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');
  const [indicatorPosition, setIndicatorPosition] = useState(50);

  const calculateBMI = () => {
    if (!height || !weight) return;

    const heightInMeters = parseFloat(height) / 100;
    const weightInKg = parseFloat(weight);
    const calculatedBMI = (weightInKg / (heightInMeters * heightInMeters)).toFixed(1);

    setBmi(calculatedBMI);
    setCategory(getBMICategory(calculatedBMI));
    setIndicatorPosition(getIndicatorPosition(calculatedBMI));
  };

  const getBMICategory = (bmiValue) => {
    const value = parseFloat(bmiValue);
    if (value < 18.5) return 'Underweight';
    if (value < 25) return 'Normal Weight';
    if (value < 30) return 'Overweight';
    if (value < 35) return 'Obese';
    return 'Extremely Obese';
  };

  const getIndicatorPosition = (bmiValue) => {
    const value = parseFloat(bmiValue);
    if (value < 18.5) {
      return 5 + (value / 18.5) * 19;
    } else if (value < 25) {
      return 25 + ((value - 18.5) / 6.5) * 16;
    } else if (value < 30) {
      return 42 + ((value - 25) / 5) * 15;
    } else if (value < 35) {
      return 58 + ((value - 30) / 5) * 16;
    } else {
      return Math.min(75 + ((value - 35) / 10) * 21, 96);
    }
  };

  return (
    <section className="bmi-calculator">
      <div className="container">
        <h2 className="section-title">BMI Calculator</h2>
        <p className="section-description">
          Calculate your Body Mass Index to understand your fitness level
        </p>
        <div className="bmi-content">
          <div className="bmi-left">
            <BMIForm
              height={height}
              weight={weight}
              onHeightChange={setHeight}
              onWeightChange={setWeight}
              onCalculate={calculateBMI}
            />
            <BMIResult bmi={bmi} category={category} />
          </div>
          <div className="bmi-right">
            <BMIScale indicatorPosition={indicatorPosition} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
