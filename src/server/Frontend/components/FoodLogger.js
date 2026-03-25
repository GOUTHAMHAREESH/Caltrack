import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const foodCalories = {
  apple: 52,
  banana: 89,
  rice: 130,
  egg: 68,
  bread: 75,
  milk: 42,
  chicken: 165,
  fish: 206,
  potato: 77,
  chapati: 104,
  idli: 20,
  chutney: 30,
};

const USDA_API_KEY = "dhKfct77EZM5YyYJeaxsGjtG6hNGMc99W9278LXd";
axios.defaults.baseURL = 'http://localhost:8082';

const fetchCaloriesFromUSDA = async (foodName) => {
  try {
    const response = await fetch(
      `https://api.nal.usda.gov/fdc/v1/foods/search?query=${foodName}&dataType=Survey%20(FNDDS)&api_key=${USDA_API_KEY}`
    );
    const data = await response.json();
    if (data.foods && data.foods.length > 0) {
      const nutrients = data.foods[0].foodNutrients;
      const energy = nutrients.find((n) => n.nutrientName === "Energy" && n.unitName === "KCAL");
      return energy ? Math.round(energy.value) : '';
    }
    return '';
  } catch (error) {
    console.error("USDA fetch error:", error);
    return '';
  }
};

function FoodLogger() {
  const [userId, setUserId] = useState(null);
  const [foodList, setFoodList] = useState([]);
  const [newFood, setNewFood] = useState({ name: '', calories: '', quantity: 1 });
  const [editIndex, setEditIndex] = useState(null);
  const [waterIntake, setWaterIntake] = useState(0); // ml
  const [weightKg, setWeightKg] = useState(60); // for hydration goal
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const recommendedWaterIntake = Math.round(weightKg * 33); // ml

  // Initialize userId and fetch logs
  useEffect(() => {
    const id = localStorage.getItem('userId');
    if (id) {
      setUserId(id);
      fetchLogs();
    }
  }, []);

  const fetchLogs = useCallback(async () => {
    if (!userId) return;
    
    setLoading(true);
    try {
      const res = await axios.get(`/api/food/${userId}`);
      setFoodList(res.data);
    } catch (error) {
      console.error("Failed to fetch food logs:", error);
      setFoodList([]); // Reset to empty array on error
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Re-fetch logs when component mounts or tab becomes active
  useEffect(() => {
    if (userId) {
      fetchLogs();
    }
    
    // Add visibility change listener
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && userId) {
        fetchLogs();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [userId, fetchLogs]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewFood((prev) => ({ ...prev, [name]: value }));

    if (name === 'name') {
      const lower = value.toLowerCase();
      if (foodCalories[lower]) {
        setNewFood((prev) => ({ ...prev, calories: foodCalories[lower] }));
      } else {
        // Debounced USDA API call
        const timeoutId = setTimeout(async () => {
          const autoCalories = await fetchCaloriesFromUSDA(value);
          if (autoCalories) {
            setNewFood((prev) =>
              prev.name.toLowerCase() === value.toLowerCase()
                ? { ...prev, calories: autoCalories }
                : prev
            );
          }
        }, 500);
        
        // Store timeout ID to clear it if user keeps typing
        return () => clearTimeout(timeoutId);
      }
    }
  };

  const validateForm = () => {
    const formErrors = {};
    
    if (!newFood.name || typeof newFood.name !== 'string' || !newFood.name.trim()) {
  formErrors.name = 'Food name is required';
}

    if (!newFood.calories || isNaN(newFood.calories) || Number(newFood.calories) <= 0) {
      formErrors.calories = 'Valid calories required';
    }
    if (!newFood.quantity || isNaN(newFood.quantity) || Number(newFood.quantity) <= 0) {
      formErrors.quantity = 'Valid quantity required';
    }
    
    return formErrors;
  };

  const handleAdd = async () => {
    const formErrors = validateForm();
    setErrors(formErrors);
    
    if (Object.keys(formErrors).length > 0) {
      return;
    }

    const entry = {
      ...newFood,
      calories: Number(newFood.calories),
      quantity: Number(newFood.quantity),
      totalCalories: Number(newFood.calories) * Number(newFood.quantity),
      userId,
    };

    setLoading(true);
    try {
      if (editIndex !== null) {
        // Update existing entry
        const { id } = foodList[editIndex];
        await axios.post('/api/food', { ...entry, id });
        setEditIndex(null);
      } else {
        // Add new entry
        await axios.post('/api/food', entry);
      }
      
      // Reset form
      setNewFood({ name: '', calories: '', quantity: 1 });
      setErrors({});
      
      // Refresh the food list
      await fetchLogs();
    } catch (err) {
      console.error("Error saving food:", err);
      setErrors({ api: 'Failed to save food entry. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (index) => {
    if (!window.confirm('Are you sure you want to delete this food entry?')) {
      return;
    }

    setLoading(true);
    try {
      const { id } = foodList[index];
      await axios.delete(`/api/food/${id}`);
      
      // Immediately refresh the food list
      await fetchLogs();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete food entry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (index) => {
    const { name, calories, quantity } = foodList[index];
    setNewFood({ name, calories: calories.toString(), quantity: quantity.toString() });
    setEditIndex(index);
    setErrors({});
  };

  const handleCancelEdit = () => {
    setNewFood({ name: '', calories: '', quantity: 1 });
    setEditIndex(null);
    setErrors({});
  };

  const handleWaterLog = () => {
    setWaterIntake((prev) => prev + 250); // +1 glass
  };

  const handleResetWater = () => {
    setWaterIntake(0);
  };

  const totalCalories = foodList.reduce((sum, food) => sum + Number(food.totalCalories || 0), 0);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🥗 Food Logger with Quantity</h2>

      {/* Food Input Section */}
      <div className="row justify-content-center mb-4">
        <div className="col-md-6">
          {!userId && <p className="text-danger">Please log in to use the food logger.</p>}
          {errors.api && <p className="text-danger">{errors.api}</p>}
          {loading && <p className="text-info">Processing...</p>}
          
          <div className="mb-2">
            <input
              type="text"
              name="name"
              value={newFood.name}
              placeholder="Enter food name"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
          
          <div className="mb-2">
            <input
              type="number"
              name="calories"
              value={newFood.calories}
              placeholder="Calories per unit"
              className={`form-control ${errors.calories ? 'is-invalid' : ''}`}
              onChange={handleChange}
              min="0"
              disabled={loading}
            />
            {errors.calories && <div className="invalid-feedback">{errors.calories}</div>}
          </div>
          
          <div className="mb-2">
            <input
              type="number"
              name="quantity"
              value={newFood.quantity}
              placeholder="Quantity"
              className={`form-control ${errors.quantity ? 'is-invalid' : ''}`}
              min="1"
              onChange={handleChange}
              disabled={loading}
            />
            {errors.quantity && <div className="invalid-feedback">{errors.quantity}</div>}
          </div>
          
          <div className="d-flex gap-2">
            <button 
              className="btn btn-success flex-fill" 
              onClick={handleAdd} 
              disabled={!userId || loading}
            >
              {loading ? 'Saving...' : (editIndex !== null ? 'Update Entry' : 'Add Food')}
            </button>
            
            {editIndex !== null && (
              <button 
                className="btn btn-secondary" 
                onClick={handleCancelEdit}
                disabled={loading}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Food Table */}
      {loading && foodList.length === 0 ? (
        <div className="text-center">
          <p>Loading food entries...</p>
        </div>
      ) : foodList.length > 0 ? (
        <div className="row justify-content-center">
          <div className="col-md-10">
            <table className="table table-bordered text-center">
              <thead className="table-success">
                <tr>
                  <th>#</th>
                  <th>Food</th>
                  <th>Per Unit</th>
                  <th>Qty</th>
                  <th>Total Calories</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {foodList.map((food, idx) => (
                  <tr key={food.id || idx}>
                    <td>{idx + 1}</td>
                    <td>{food.food_name}</td>
                    <td>{food.calories} kcal</td>
                    <td>{food.quantity}</td>
                    <td>{food.totalCalories} kcal</td>
                    <td>
                      <button 
                        className="btn btn-sm btn-warning me-2" 
                        onClick={() => handleEdit(idx)}
                        disabled={loading}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-sm btn-danger" 
                        onClick={() => handleDelete(idx)}
                        disabled={loading}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                <tr>
                  <td colSpan="4"><strong>Total</strong></td>
                  <td colSpan="2"><strong>{totalCalories} kcal</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center">
          <p>No food entries yet. Add your first meal above!</p>
        </div>
      )}

      {/* Hydration Tracker */}
      <div className="row justify-content-center mt-5">
        <div className="col-md-6 text-center border p-4 rounded bg-light">
          <h4>💧 Hydration Tracker</h4>
          <div className="mb-2">
            <label className="form-label">Your Weight (kg):</label>
            <input
              type="number"
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value) || 60)}
              min="20"
              max="200"
              className="form-control mb-2"
            />
          </div>
          <p>Recommended: <strong>{recommendedWaterIntake} ml/day</strong></p>
          <p>Logged: <strong>{waterIntake} ml</strong></p>
          <div className="progress mb-3">
            <div 
              className="progress-bar" 
              role="progressbar" 
              style={{width: `${Math.min((waterIntake / recommendedWaterIntake) * 100, 100)}%`}}
            >
              {Math.round((waterIntake / recommendedWaterIntake) * 100)}%
            </div>
          </div>
          <button className="btn btn-info me-2" onClick={handleWaterLog}>
            +1 Glass (250ml)
          </button>
          <button className="btn btn-secondary" onClick={handleResetWater}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodLogger;