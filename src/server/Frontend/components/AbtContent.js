import React, { useEffect } from 'react';
import img1 from '../images/About1.jpg';
import img2 from '../images/about2.jpg';
import img3 from '../images/about3.jpg';
import img4 from '../images/about4.jpg';
import img5 from '../images/about5.jpg';
import video1 from '../Videos/video1.mp4';
import video2 from '../Videos/video2.mp4';
import video3 from '../Videos/video3.mp4';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Styles/About.css';

function AbtImg() {
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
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

    setTimeout(() => {
      elements.forEach((el) => observer.observe(el));
    }, 100);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="container-fluid">
      {/* Top Banner Image + Intro Text */}
      <div className="row">
        <div className="col-md-6 col-12 pb-4 pt-4 text-center animate-on-scroll">
          <img className="pic img-fluid" src={img1} alt="Not found" />
        </div>
        <div className="col-md-6 col-12 p-5 animate-on-scroll">
          <h1 className="heading text-center">
            Welcome to TAXITEL — your trusted partner for seamless cab rentals and travel experiences.
          </h1>
        </div>
      </div>

      {/* Video 1 */}
      <div className="row justify-content-center mx-auto pt-4 pb-4 animate-on-scroll">
        <div className="col-md-10">
          <video loop autoPlay muted className="vdo">
            <source src={video1} type="video/mp4" />
            Sorry, your browser doesn't support embedded videos.
          </video>
        </div>
      </div>

      {/* Paragraph */}
      <div className="row">
        <div className="col-md-8 mx-auto animate-on-scroll">
          <p className="text-center p-4">
            TAXITEL was born with the mission to revolutionize local travel by offering reliable, safe, and on-demand cab services.
            Whether it’s a quick city ride or a long-distance journey, we ensure every ride is comfortable, affordable, and convenient.
          </p>
        </div>
      </div>

      {/* Image Grid */}
      <div className="row justify-content-center p-3 animate-on-scroll">
        <div className="col-md-4 col-sm-6 col-12 text-center mb-3">
          <img className="photo img-fluid" src={img2} alt="Not found" />
        </div>
        <div className="col-md-4 col-sm-6 col-12 text-center mb-3">
          <img className="photo img-fluid" src={img3} alt="Not found" />
        </div>
        <div className="col-md-4 col-sm-6 col-12 text-center mb-3">
          <img className="photo img-fluid" src={img4} alt="Not found" />
        </div>
      </div>

      {/* Paragraph */}
      <div className="row">
        <div className="col-md-8 mx-auto animate-on-scroll">
          <p className="text-center p-4">
            From weddings and family trips to corporate events and airport pickups, TAXITEL offers tailored cab rental solutions to meet every need.
            Our team is committed to punctuality, clean vehicles, and courteous service that turns everyday travel into a smooth ride.
          </p>
        </div>
      </div>

      {/* Video 2 */}
      <div className="row justify-content-center mx-auto pt-4 pb-4 animate-on-scroll">
        <div className="col-md-10">
          <video loop autoPlay muted className="vdo">
            <source src={video2} type="video/mp4" />
            Sorry, your browser doesn't support embedded videos.
          </video>
        </div>
      </div>

      {/* Second Feature Image + Text */}
      <div className="row">
        <div className="col-md-6 col-12 pb-4 pt-4 text-center animate-on-scroll">
          <img className="pic img-fluid" src={img5} alt="Not found" />
        </div>
        <div className="col-md-6 col-12 p-5 animate-on-scroll">
          <p className="text-center pt-5">
            Our fleet includes a wide range of vehicles — from sedans to SUVs — all maintained to the highest standards.
            With transparent pricing and easy online booking, TAXITEL ensures a hassle-free rental experience for every customer.
          </p>
        </div>
      </div>

      {/* Video 3 */}
      <div className="row justify-content-center mx-auto pt-4 pb-4 animate-on-scroll">
        <div className="col-md-10">
          <video loop autoPlay muted className="vdo">
            <source src={video3} type="video/mp4" />
            Sorry, your browser doesn't support embedded videos.
          </video>
        </div>
      </div>

      {/* Final Paragraph */}
      <div className="row">
        <div className="col-md-8 mx-auto animate-on-scroll">
          <p className="text-center pt-5 pb-5">
            At TAXITEL, we don’t just drive you to your destination — we drive trust.
            Join our growing community of satisfied customers and experience the joy of efficient, reliable, and premium cab services throughout Kerala and beyond.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AbtImg;
