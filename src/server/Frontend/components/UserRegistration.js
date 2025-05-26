import React, { useState } from 'react';
import { FaUser } from 'react-icons/fa';
import { MdKey, MdEmail, MdPhone, MdLocationOn, MdDriveFileRenameOutline } from 'react-icons/md';
import axios from 'axios';

function UserRegistration({ handleGoBackToUserLogin, handleSwitchToLog }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    full_name: '',
    email: '',
    phone: '',
    address: '',
    id_proof: null,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = {};

    if (formData.password.length < 6) validationErrors.password = 'Minimum 6 characters';
    if (formData.username.length < 6) validationErrors.username = 'Minimum 6 characters';
    if (formData.password !== formData.confirmPassword) validationErrors.confirmPassword = 'Passwords do not match';
    if (!formData.id_proof) validationErrors.id_proof = 'Please upload ID proof';

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      const data = new FormData();
      for (const key in formData) {
        if (key !== 'confirmPassword') data.append(key, formData[key]);
      }

      setLoading(true);
      axios.post('http://localhost:8081/users/register', data)
        .then(res => {
          setLoading(false);
          if (res.data === 'Success') {
            setRegistrationSuccess(true);
            setTimeout(() => handleSwitchToLog(), 1000);
          } else {
            setErrors({ server: 'Registration failed' });
          }
        })
        .catch(() => {
          setLoading(false);
          setErrors({ server: 'Something went wrong. Try again.' });
        });
    }
  };

  return (
    <div className="container-div loaded">
      <div className="wrapper">
        <div className="logbox">
          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <h1>User Registration</h1>

            <div className="input-box">
              <input
                type="text"
                placeholder="Full Name"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
              />
              <MdDriveFileRenameOutline className="icon" />
            </div>

            <div className="input-box">
              <input
                type="email"
                placeholder="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <MdEmail className="icon" />
            </div>

            <div className="input-box">
              <input
                type="tel"
                placeholder="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <MdPhone className="icon" />
            </div>

            <div className="input-box">
              <input
                type="text"
                placeholder="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
              <MdLocationOn className="icon" />
            </div>

            <div className="input-box">
              <input
                type="text"
                placeholder="Username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                autoComplete="off"
                required
              />
              <FaUser className="icon" />
              {errors.username && <span>{errors.username}</span>}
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
              {errors.password && <span>{errors.password}</span>}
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
              {errors.confirmPassword && <span>{errors.confirmPassword}</span>}
            </div>

            {/* Styled File Input (ID Proof) */}
            <div className="input-box">
              <input
                type="file"
                name="id_proof"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleChange}
                required
                style={{
                  padding: "10px 20px",
                  color: "#FFD700",
                  background: "transparent",
                  border: "1px solid #FFD700",
                  borderRadius: "30px",
                }}
              />
              {errors.id_proof && <span>{errors.id_proof}</span>}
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
