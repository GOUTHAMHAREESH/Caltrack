import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function BMICalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(localStorage.getItem("bmi") || null);
  const [category, setCategory] = useState(localStorage.getItem("bmiCategory") || '');
  const [tip, setTip] = useState(localStorage.getItem("bmiTip") || '');

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w) return;

    const bmiVal = w / ((h / 100) ** 2);
    const bmiFixed = bmiVal.toFixed(2);
    setBmi(bmiFixed);
    localStorage.setItem("bmi", bmiFixed);

    if (bmiVal < 18.5) {
      setCategory('Underweight');
      setTip('Consider increasing your calorie intake with nutritious foods.');
      localStorage.setItem("bmiCategory", 'Underweight');
      localStorage.setItem("bmiTip", 'Consider increasing your calorie intake with nutritious foods.');
    } else if (bmiVal < 25) {
      setCategory('Normal');
      setTip('Great job! Maintain your BMI with a balanced diet and regular exercise.');
      localStorage.setItem("bmiCategory", 'Normal');
      localStorage.setItem("bmiTip", 'Great job! Maintain your BMI with a balanced diet and regular exercise.');
    } else if (bmiVal < 30) {
      setCategory('Overweight');
      setTip('Try incorporating more physical activity and watch portion sizes.');
      localStorage.setItem("bmiCategory", 'Overweight');
      localStorage.setItem("bmiTip", 'Try incorporating more physical activity and watch portion sizes.');
    } else {
      setCategory('Obese');
      setTip('Focus on consistent exercise and seek professional guidance if needed.');
      localStorage.setItem("bmiCategory", 'Obese');
      localStorage.setItem("bmiTip", 'Focus on consistent exercise and seek professional guidance if needed.');
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🧮 BMI Calculator</h2>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <form onSubmit={calculateBMI}>
            <input
              type="number"
              placeholder="Height (cm)"
              className="form-control mb-2"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              min="1"
              required
            />
            <input
              type="number"
              placeholder="Weight (kg)"
              className="form-control mb-2"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              min="1"
              required
            />
            <button type="submit" className="btn btn-primary w-100">
              Calculate BMI
            </button>
          </form>

          {bmi && (
            <div className="alert alert-info mt-4 text-center">
              <h4>Your BMI: {bmi}</h4>
              <p>Category: <strong>{category}</strong></p>
              <p className="mb-0"><em>{tip}</em></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BMICalculator;
