import React, { useEffect } from 'react';
import '../Styles/Cards.css';

const itemData = [
  {
    img: 'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Healthy Breakfast',
    caption: 'Kickstart your day with high-protein oats, fruits, and a fiber-rich meal.',
  },
  {
    img: 'https://images.pexels.com/photos/4944973/pexels-photo-4944973.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Cardio Workout',
    caption: 'Burn fat and boost endurance with 30-minute home-based cardio routines.',
  },
  {
    img: 'https://images.pexels.com/photos/14090247/pexels-photo-14090247.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Low-Calorie Snacks',
    caption: 'Stay full between meals with these nutritious under-200-calorie snacks.',
  },
  {
    img: 'https://images.pexels.com/photos/949126/pexels-photo-949126.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Strength Training',
    caption: 'Build lean muscle with beginner-friendly strength training exercises.',
  },
  {
    img: 'https://images.pexels.com/photos/4109516/pexels-photo-4109516.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Meal Prep Ideas',
    caption: 'Plan and prep your weekly meals to save time and track calories better.',
  },
  {
    img: 'https://images.pexels.com/photos/3124674/pexels-photo-3124674.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Hydration Tracker',
    caption: 'Track your daily water intake and stay energized throughout the day.',
  },
  {
    img: 'https://images.pexels.com/photos/6582860/pexels-photo-6582860.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Yoga for Beginners',
    caption: 'Relax and improve flexibility with easy-to-follow yoga routines.',
  },
  {
    img: 'https://images.pexels.com/photos/8454902/pexels-photo-8454902.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Daily Step Goals',
    caption: 'Challenge yourself to complete 10,000 steps a day with CalTrack.',
  },
  {
    img: 'https://images.pexels.com/photos/2966196/pexels-photo-2966196.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Balanced Lunch',
    caption: 'Enjoy wholesome lunches with the right mix of carbs, protein, and veggies.',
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
