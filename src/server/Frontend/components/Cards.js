import React, { useEffect } from 'react';
import '../Styles/Cards.css';

const itemData = [
  {
    img: 'https://images.pexels.com/photos/3764986/pexels-photo-3764986.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Luxury Sedan',
    caption: 'Experience smooth rides with our premium sedans, perfect for business or leisure.',
  },
  {
    img:'https://images.pexels.com/photos/119435/pexels-photo-119435.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Family SUV',
    caption: 'Spacious SUVs ideal for family trips, equipped with all modern comforts.',
  },
  {
    img: 'https://images.pexels.com/photos/5717041/pexels-photo-5717041.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Executive Pickup',
    caption: 'Timely and professional pickups for corporate clients and executives.',
  },
  {
    img: 'https://images.pexels.com/photos/2613461/pexels-photo-2613461.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Event Rentals',
    caption: 'Book stylish vehicles for weddings, parties, and other special occasions.',
  },
  {
    img: 'https://images.pexels.com/photos/32155948/pexels-photo-32155948/free-photo-of-vintage-jeep-on-a-hilltop-overlooking-clouds.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Outstation Trips',
    caption: 'Reliable outstation travel with well-maintained cabs and expert drivers.',
  },
  {
    img: 'https://images.pexels.com/photos/30326250/pexels-photo-30326250/free-photo-of-classic-car-driving-through-snowy-turkish-mountains.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Budget Rides',
    caption: 'Affordable and efficient cab options for daily commutes and short trips.',
  },
  {
    img: 'https://images.pexels.com/photos/5647593/pexels-photo-5647593.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Airport Transfers',
    caption: 'Hassle-free airport drop and pickup services, always on time.',
  },
  {
    img: 'https://images.pexels.com/photos/7235561/pexels-photo-7235561.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Weekend Getaways',
    caption: 'Plan your weekend trips with our flexible and friendly cab packages.',
  },
  {
    img: 'https://images.pexels.com/photos/8230948/pexels-photo-8230948.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    title: 'Tour Packages',
    caption: 'Explore Kerala with curated taxi tour packages tailored for every traveler.',
  },
];

function Cards() {
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.3,
    };

    const handleIntersect = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        } else {
          entry.target.classList.remove('animate');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, options);

    const elements = document.querySelectorAll('.card-container');
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="container-fluid">
      <div className="row g-4 p-4 m-0">
        {itemData.map((photo, index) => (
          <div key={index} className="col-md-4 card-container">
            <div className="card">
              <img src={photo.img} alt={photo.title} />
              <div className="card-overlay">
                <div className="card-area">
                  <h5 className="custom-title">{photo.title}</h5>
                  <p className="custom-text">{photo.caption}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cards;
