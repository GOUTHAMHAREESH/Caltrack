import React, { useEffect } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import img1 from '../images/food.jpg';
import img2 from '../images/food2.jpg';
import img3 from '../images/food3.jpg';
import img4 from '../images/food4.jpg';
import img5 from '../images/food5.jpg';
import img6 from '../images/food6.jpg';
import video1 from '../Videos/video4.mp4';
import video2 from '../Videos/video5.mp4';
import video3 from '../Videos/video6.mp4';
import '../Styles/Home.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function Slide() {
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
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="container-fluid pt-2 pb-2 home">
      <Carousel data-bs-theme="dark" className="pt-3 animate-on-scroll" interval={1000}>
        <Carousel.Item className="p-0">
          <img className="d-block w-100" src={img1} alt="First slide" />
          <Carousel.Caption className="text-center">
            <h5 className='text-dark'>Book Rides Effortlessly</h5>
            <p className='slide-para1'>Plan your travel with comfort, speed, and style—powered by TAXITEL.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item className="p-0">
          <img className="d-block w-100" src={img3} alt="Second slide" />
          <Carousel.Caption className="text-center">
            <h5 className='text-white'>Weddings & Special Events</h5>
            <p className='slide-para2'>Luxury car rentals for your special day, only at TAXITEL.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item className="p-0">
          <img className="d-block w-100" src={img2} alt="Third slide" />
          <Carousel.Caption className="text-center">
            <h5 className='text-white'>Reliable Outstation Services</h5>
            <p className='slide-para3'>Your trusted partner for safe and affordable long-distance rides.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      <div className="row animate-on-scroll">
        <div className="col-md-6 col-12 pt-5 text-center">
          <h2>Welcome to TAXITEL</h2>
          <p className='home-para'>Kerala’s smart cab rental service for city rides, weddings, and outstation trips.</p>
        </div>
        <div className="col-md-6 col-12 pt-5 text-center">
          <h2>Our Services</h2>
          <p className='home-para'>From sedans to SUVs, TAXITEL offers the right ride for every occasion.</p>
        </div>
      </div>

      <div className="row animate-on-scroll">
        <div className="col-md-4 col-12 text-center pt-5">
          <h3>Quick City Rides</h3>
          <p className='home-para'>Need a cab in minutes? TAXITEL gets you moving fast.</p>
        </div>
        <div className="col-md-4 col-12 text-center pt-5">
          <h3>Wedding & Event Rentals</h3>
          <p className='home-para'>Choose premium vehicles for your unforgettable events.</p>
        </div>
        <div className="col-md-4 col-12 text-center pt-5">
          <h3>24x7 Customer Support</h3>
          <p className='home-para'>Our team is always here to ensure your trip goes smoothly.</p>
        </div>
      </div>

      <div className="row animate-on-scroll">
        <div className="col-md-6 col-12 pt-5 text-center">
          <video loop autoPlay muted className="w-100">
            <source src={video1} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="col-md-6 col-12 pt-5 text-center">
          <video loop autoPlay muted className="w-100">
            <source src={video2} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <div className="row animate-on-scroll">
        <div className="col-md-12 col-12 pt-5 text-center">
          <h2>Why Choose TAXITEL?</h2>
          <p className='home-para'>We combine reliability, affordability, and luxury in one platform.</p>
        </div>
      </div>

      <div className="row animate-on-scroll">
        <div className="col-md-4 col-12 text-center pt-5">
          <img className="w-100" src={img4} alt="Fleet" />
          <h4 className="pt-3">Well-Maintained Fleet</h4>
          <p className='home-para'>All vehicles are regularly serviced for your safety and comfort.</p>
        </div>
        <div className="col-md-4 col-12 text-center pt-5">
          <img className="w-100" src={img5} alt="Drivers" />
          <h4 className="pt-3">Professional Drivers</h4>
          <p className='home-para'>Trained, verified, and courteous drivers at your service.</p>
        </div>
        <div className="col-md-4 col-12 text-center pt-5">
          <img className="w-100" src={img6} alt="Pricing" />
          <h4 className="pt-3">Transparent Pricing</h4>
          <p className='home-para'>No hidden charges—pay only for what you book.</p>
        </div>
      </div>

      <div className="row animate-on-scroll">
        <div className="col-md-12 col-12 pt-5 text-center">
          <h2>Book Your Ride Today</h2>
          <p className='home-para'>Use our simple booking form to schedule a ride with TAXITEL in seconds.</p>
        </div>
      </div>

      <div className="row animate-on-scroll">
        <div className="col-md-12 col-12 pt-5 text-center">
          <video loop autoPlay muted className="w-100 vdo">
            <source src={video3} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <div className="row animate-on-scroll">
        <div className="col-md-12 col-12 pt-5 text-center">
          <h2>Stay Connected</h2>
          <p className='home-para'>Follow TAXITEL on social media for updates, offers, and more.</p>
        </div>
      </div>
    </div>
  );
}

export default Slide;
