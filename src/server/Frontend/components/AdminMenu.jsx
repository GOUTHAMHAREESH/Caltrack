import React, { useState } from 'react';
import axios from 'axios';

function AdminCabManagement() {
  const [cab, setCab] = useState({
    cabId: '',
    model: '',
    fuelType: 'Petrol',
    seatingCapacity: '',
    pricePerKm: '',
    vehicleType: '',
    isAvailable: true,
    imageUrl: ''
  });

  const [removeCabId, setRemoveCabId] = useState('');
  const [editCabId, setEditCabId] = useState('');
  const [editStatus, setEditStatus] = useState(null);
  const [addStatus, setAddStatus] = useState(null);
  const [removeStatus, setRemoveStatus] = useState(null);

  // Input handler for add/edit form
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCab(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Add new cab
  const handleAddCab = () => {
    if (!cab.cabId || !cab.model || !cab.vehicleType || !cab.seatingCapacity || !cab.pricePerKm) {
      setAddStatus('Please fill in all required fields');
      return;
    }

    const cabData = {
      ...cab,
      seatingCapacity: Number(cab.seatingCapacity),
      pricePerKm: Number(cab.pricePerKm),
    };

    axios.post('http://localhost:8081/cabs/add', cabData)
      .then(() => {
        setAddStatus('Cab added successfully');
        setCab({
          cabId: '',
          model: '',
          fuelType: 'Petrol',
          seatingCapacity: '',
          pricePerKm: '',
          vehicleType: '',
          isAvailable: true,
          imageUrl: ''
        });
      })
      .catch(error => {
        if (error.response) {
          setAddStatus(`Error adding cab: ${error.response.data.error || error.response.data.message}`);
        } else if (error.request) {
          setAddStatus('Network error, please try again later.');
        } else {
          setAddStatus('Something went wrong, please try again.');
        }
      });
  };

  // Remove cab by ID
  const handleRemoveCab = () => {
    if (!removeCabId.trim()) {
      setRemoveStatus('Please enter cab ID to remove');
      return;
    }

    axios.delete(`http://localhost:8081/cabs/${removeCabId.trim()}`)
      .then(() => {
        setRemoveStatus('Cab removed successfully');
        setRemoveCabId('');
      })
      .catch(error => {
        if (error.response && error.response.status === 404) {
          setRemoveStatus('Error: Cab not found');
        } else {
          setRemoveStatus('Error removing cab');
        }
      });
  };

  // Load cab details for editing
  const handleLoadCabForEdit = () => {
    if (!editCabId.trim()) {
      setEditStatus('Please enter Cab ID to edit');
      return;
    }

    axios.get(`http://localhost:8081/cabs/${editCabId.trim()}`)
      .then(response => {
        if (response.data) {
          setCab({
            cabId: response.data.cabId || '',
            model: response.data.model || '',
            fuelType: response.data.fuelType || 'Petrol',
            seatingCapacity: response.data.seatingCapacity?.toString() || '',
            pricePerKm: response.data.pricePerKm?.toString() || '',
            vehicleType: response.data.vehicleType || '',
            isAvailable: response.data.isAvailable ?? true,
            imageUrl: response.data.imageUrl || ''
          });
          setEditStatus('Cab data loaded. You can now edit.');
        } else {
          setEditStatus('Cab not found');
        }
      })
      .catch(error => {
        setEditStatus('Error loading cab data');
      });
  };

  // Update existing cab
  const handleUpdateCab = () => {
    if (!cab.cabId) {
      setEditStatus('No cab loaded for update');
      return;
    }
    if (!cab.model || !cab.vehicleType || !cab.seatingCapacity || !cab.pricePerKm) {
      setEditStatus('Please fill in all required fields');
      return;
    }

    const updatedCabData = {
      ...cab,
      seatingCapacity: Number(cab.seatingCapacity),
      pricePerKm: Number(cab.pricePerKm),
    };

    axios.put(`http://localhost:8081/cabs/${cab.cabId}`, updatedCabData)
      .then(() => {
        setEditStatus('Cab updated successfully');
        setCab({
          cabId: '',
          model: '',
          fuelType: 'Petrol',
          seatingCapacity: '',
          pricePerKm: '',
          vehicleType: '',
          isAvailable: true,
          imageUrl: ''
        });
        setEditCabId('');
      })
      .catch(error => {
        if (error.response) {
          setEditStatus(`Error updating cab: ${error.response.data.error || error.response.data.message}`);
        } else {
          setEditStatus('Error updating cab');
        }
      });
  };

  const preventSubmit = (e) => e.preventDefault();

  return (
    <div className="admin-cab container">

      {/* Add Cab Section */}
      <h1 className='admin-head'>Add Cab</h1>
      <form onSubmit={preventSubmit}>
        <input
          type="text"
          placeholder="Cab ID"
          name="cabId"
          className="form-input"
          value={cab.cabId}
          onChange={handleInputChange}
          required
        />
        <input
          type="text"
          placeholder="Model"
          name="model"
          className="form-input"
          value={cab.model}
          onChange={handleInputChange}
          required
        />
        <select
          name="fuelType"
          className="form-input"
          value={cab.fuelType}
          onChange={handleInputChange}
        >
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
          <option value="Electric">Electric</option>
          <option value="CNG">CNG</option>
        </select>
        <input
          type="number"
          placeholder="Seating Capacity"
          name="seatingCapacity"
          className="form-input"
          value={cab.seatingCapacity}
          onChange={handleInputChange}
          min={1}
          required
        />
        <input
          type="number"
          placeholder="Price per Km"
          name="pricePerKm"
          className="form-input"
          value={cab.pricePerKm}
          onChange={handleInputChange}
          min={0}
          step="0.01"
          required
        />
        <select
          name="vehicleType"
          className="form-input"
          value={cab.vehicleType}
          onChange={handleInputChange}
          required
        >
          <option value="">Select Vehicle Type</option>
          <option value="Sedan">Sedan</option>
          <option value="SUV">SUV</option>
          <option value="Hatchback">Hatchback</option>
          <option value="Luxury">Luxury</option>
        </select>
        <input
          type="text"
          placeholder="Image URL"
          name="imageUrl"
          className="form-input"
          value={cab.imageUrl}
          onChange={handleInputChange}
        />
        <button type="button" className='admin-button' onClick={handleAddCab}>Add Cab</button>
        {addStatus && <p>{addStatus}</p>}
      </form>

      {/* Remove Cab Section */}
      <h1 className='admin-head'>Remove Cab</h1>
      <form onSubmit={preventSubmit}>
        <input
          type="text"
          placeholder="Cab ID"
          className="form-input"
          value={removeCabId}
          onChange={(e) => setRemoveCabId(e.target.value)}
        />
        <button type="button" className='admin-button' onClick={handleRemoveCab}>Remove Cab</button>
        {removeStatus && <p>{removeStatus}</p>}
      </form>

      {/* Edit Cab Section */}
      <h1 className='admin-head'>Edit Cab</h1>
      <form onSubmit={preventSubmit} style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Enter Cab ID to edit"
          className="form-input"
          value={editCabId}
          onChange={(e) => setEditCabId(e.target.value)}
        />
        <button type="button" className='admin-button' onClick={handleLoadCabForEdit}>Load Cab Data</button>
      </form>

      {/* Only show edit form if cabId matches editCabId (loaded) */}
      {cab.cabId && cab.cabId === editCabId.trim() && (
        <form onSubmit={preventSubmit}>
          <input
            type="text"
            placeholder="Model"
            name="model"
            className="form-input"
            value={cab.model}
            onChange={handleInputChange}
            required
          />
          <select
            name="fuelType"
            className="form-input"
            value={cab.fuelType}
            onChange={handleInputChange}
          >
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
            <option value="CNG">CNG</option>
          </select>
          <input
            type="number"
            placeholder="Seating Capacity"
            name="seatingCapacity"
            className="form-input"
            value={cab.seatingCapacity}
            onChange={handleInputChange}
            min={1}
            required
          />
          <input
            type="number"
            placeholder="Price per Km"
            name="pricePerKm"
            className="form-input"
            value={cab.pricePerKm}
            onChange={handleInputChange}
            min={0}
            step="0.01"
            required
          />
          <select
            name="vehicleType"
            className="form-input"
            value={cab.vehicleType}
            onChange={handleInputChange}
            required
          >
            <option value="">Select Vehicle Type</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="Hatchback">Hatchback</option>
            <option value="Luxury">Luxury</option>
          </select>
          <input
            type="text"
            placeholder="Image URL"
            name="imageUrl"
            className="form-input"
            value={cab.imageUrl}
            onChange
={handleInputChange}
/>
<label>
Available:
<input type="checkbox" name="isAvailable" checked={cab.isAvailable} onChange={handleInputChange} />
</label>
<button type="button" className='admin-button' onClick={handleUpdateCab}>Update Cab</button>
{editStatus && <p>{editStatus}</p>}
</form>
)}
</div>
);
}

export default AdminCabManagement;