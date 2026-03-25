import React, { useState } from 'react';
import { FaUser } from 'react-icons/fa';
import { MdKey, MdEmail, MdHeight, MdFitnessCenter, MdCalendarToday, MdWc } from 'react-icons/md';
import axios from 'axios';

function UserRegistration({ handleGoBackToUserLogin, handleSwitchToLog }) {
  const [formData, setFormData] = useState({
    full_name: '',
    username: '',
    password: '',
    confirmPassword: '',
    age: '',
    gender: '',
    weight: '',
    height: '',
    activity_level: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = {};

    if (!formData.username || formData.username.trim().length < 3) validationErrors.username = 'Username must be at least 3 characters';
    if (!formData.full_name || formData.full_name.trim().length < 3) validationErrors.full_name = 'Full name must be at least 3 characters';
    if (!formData.password || formData.password.length < 6) validationErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) validationErrors.confirmPassword = 'Passwords do not match';
    if (!formData.age || isNaN(formData.age) || formData.age <= 0 || formData.age > 120) validationErrors.age = 'Please enter a valid age between 1-120';
    if (!formData.gender) validationErrors.gender = 'Please select your gender';
    if (!formData.weight || isNaN(formData.weight) || formData.weight <= 0 || formData.weight > 500) validationErrors.weight = 'Please enter a valid weight between 1-500 kg';
    if (!formData.height || isNaN(formData.height) || formData.height <= 0 || formData.height > 300) validationErrors.height = 'Please enter a valid height between 1-300 cm';
    if (!formData.activity_level) validationErrors.activity_level = 'Please select your activity level';

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      const data = { ...formData };
      delete data.confirmPassword; // remove confirmPassword before sending

      setLoading(true);
axios.post('http://localhost:8082/api/auth/register', data)
  .then(res => {
    setLoading(false);
    if (res.data.message === 'User registered successfully') {
      setRegistrationSuccess(true);
      setTimeout(() => handleSwitchToLog(), 1500);
    } else {
      setErrors({ server: res.data.message || 'Registration failed' });
    }
  })
  .catch((err) => {
    setLoading(false);
    if (err.response?.data?.message) {
      setErrors({ server: err.response.data.message });
    } else {
      setErrors({ server: 'Something went wrong. Try again.' });
    }
  });

    }
  };

  return (
    <div className="container-div loaded">
      <div className="wrapper">
        <div className="logbox">
          <form onSubmit={handleSubmit}>
            <h1>CalTrack Registration</h1>

            <div className="input-box">
              <input
                type="text"
                placeholder="Full Name"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
              />
              <FaUser className="icon" />
              {errors.full_name && <span className="error-text">{errors.full_name}</span>}
            </div>

            <div className="input-box">
              <input
                type="text"
                placeholder="Username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />
              <FaUser className="icon" />
              {errors.username && <span className="error-text">{errors.username}</span>}
            </div>

            <div className="input-box">
              <input
                type="password"
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="off"
                required
              />
              <MdKey className="icon" />
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="input-box">
              <input
                type="password"
                placeholder="Confirm Password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="off"
                required
              />
              <MdKey className="icon" />
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
            </div>

            <div className="input-box">
              <input
                type="number"
                placeholder="Age"
                name="age"
                min="1"
                value={formData.age}
                onChange={handleChange}
                required
              />
              <MdCalendarToday className="icon" />
              {errors.age && <span className="error-text">{errors.age}</span>}
            </div>

            <div className="input-box">
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              <MdWc className="icon" />
              {errors.gender && <span className="error-text">{errors.gender}</span>}
            </div>

            <div className="input-box">
              <input
                type="number"
                placeholder="Weight (kg)"
                name="weight"
                min="1"
                step="0.1"
                value={formData.weight}
                onChange={handleChange}
                required
              />
              <MdFitnessCenter className="icon" />
              {errors.weight && <span className="error-text">{errors.weight}</span>}
            </div>

            <div className="input-box">
              <input
                type="number"
                placeholder="Height (cm)"
                name="height"
                min="1"
                step="0.1"
                value={formData.height}
                onChange={handleChange}
                required
              />
              <MdHeight className="icon" />
              {errors.height && <span className="error-text">{errors.height}</span>}
            </div>

            <div className="input-box">
              <select
                name="activity_level"
                value={formData.activity_level}
                onChange={handleChange}
                required
              >
                <option value="">Activity Level</option>
                <option value="sedentary">Sedentary (little or no exercise)</option>
                <option value="light">Light (light exercise 1-3 days/week)</option>
                <option value="moderate">Moderate (moderate exercise 3-5 days/week)</option>
                <option value="active">Active (hard exercise 6-7 days/week)</option>
                <option value="very_active">Very Active (very hard exercise & physical job)</option>
              </select>
              <MdFitnessCenter className="icon" />
              {errors.activity_level && <span className="error-text">{errors.activity_level}</span>}
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>

            {registrationSuccess && (
              <div className="success-message">
                <p>Registered successfully! Redirecting...</p>
              </div>
            )}

            {errors.server && (
              <div className="error-message">
                <p>{errors.server}</p>
              </div>
            )}

            <div className="text-center">
              <p className="p-3 pb-0 admin-link">
                Go back to <span onClick={handleGoBackToUserLogin}>User Login</span>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UserRegistration;
