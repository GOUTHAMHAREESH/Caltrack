import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function CabCards({ filters }) {
  const [cabs, setCabs] = useState([]);
  const [filteredCabs, setFilteredCabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios.get('http://localhost:8081/cabs')
      .then(response => {
        if (Array.isArray(response.data)) {
          console.log('API response:', JSON.stringify(response.data, null, 2));
          if (response.data.length > 0) {
            console.log('Fields in first cab:', Object.keys(response.data[0]));
            console.log('Image field check:', {
              image_url: response.data[0].image_url,
              imageUrl: response.data[0].imageUrl,
              image: response.data[0].image
            });
          }
          setCabs(response.data);
          setError(null);
        } else {
          setCabs([]);
          console.warn('Unexpected data format for cabs:', response.data);
        }
      })
      .catch(error => {
        console.error('Error fetching cab data:', error);
        setError('Failed to load cabs. Please try again later.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    console.log('useEffect triggered with filters:', JSON.stringify(filters, null, 2));
    const filtered = cabs.filter(cab => {
      const fuelMatch = !filters.fuelType || cab.fuelType === filters.fuelType;
      const vehicleMatch = !filters.vehicleType || cab.vehicleType === filters.vehicleType;
      console.log(
        `Cab ${cab.cabId}: fuelType=${cab.fuelType}, vehicleType=${cab.vehicleType}, ` +
        `fuelMatch=${fuelMatch}, vehicleMatch=${vehicleMatch}`
      );
      return fuelMatch && vehicleMatch;
    });
    console.log('Filtered cabs:', JSON.stringify(filtered, null, 2));
    setFilteredCabs(filtered);
  }, [cabs, filters]);

  // Validate if URL is likely an image
  const isValidImageUrl = (url) => {
    return typeof url === 'string' && /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(url);
  };

  if (loading) {
    return <p className="text-center mt-4">Loading cabs...</p>;
  }

  if (error) {
    return <p className="text-center mt-4 text-danger">{error}</p>;
  }

  return (
    <div className="container-fluid p-4">
      <h2 className="text-center mb-4">Available Cabs</h2>
      {filteredCabs.length === 0 ? (
        <p className="text-center mt-4">No cabs match the selected filters.</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {filteredCabs.map(cab => (
            <div key={cab.cabId} className="col">
              <div className="card text-center p-3 h-100">
                {cab.image_url && isValidImageUrl(cab.image_url) ? (
                  <img
                    src={cab.image_url}
                    alt={cab.model}
                    className="card-img-top"
                    style={{ maxHeight: '180px', objectFit: 'cover' }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                      console.log(`Image failed to load for cab ${cab.cabId}: ${cab.image_url}`);
                    }}
                  />
                ) : (
                  <div style={{ height: '180px', backgroundColor: '#ddd', lineHeight: '180px' }}>
                    No Image
                  </div>
                )}
                <div className="card-body">
                  <h5 className="card-title">{cab.model || 'Unknown Model'}</h5>
                  <p className="card-text">
                    Fuel: {cab.fuelType || 'N/A'}<br />
                    Vehicle Type: {cab.vehicleType || 'N/A'}<br />
                    Seats: {cab.seatingCapacity ?? 'N/A'}<br />
                    Price/km: ₹{cab.pricePerKm ?? 'N/A'}<br />
                    Status: {cab.isAvailable ? 'Available' : 'Not Available'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

CabCards.defaultProps = {
  filters: {},
};

export default CabCards;