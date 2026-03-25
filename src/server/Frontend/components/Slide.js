import React, { useState, useEffect } from 'react';
import img1 from '../images/food.jpg';
import img2 from '../images/food2.jpg';
import img3 from '../images/food3.jpg';
import video1 from '../Videos/video4.mp4';
import video2 from '../Videos/video5.mp4';
import video3 from '../Videos/video6.mp4';

function Slide() {
  const [index, setIndex] = useState(0);

  const carouselItems = [
    { src: img1, title: 'Log Your Meals', desc: 'Track calories effortlessly with CalTrack’s intuitive system.' },
    { src: img2, title: 'Hit Your Goals', desc: 'Stay focused on weight loss, muscle gain, or wellness.' },
    { src: img3, title: 'Know Your Nutrition', desc: 'Dive deep into macros and nutrients with clear insights.' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('slide-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % carouselItems.length);
    }, 8082);
    return () => clearInterval(interval);
  }, [carouselItems.length]); // Added dependency to fix ESLint warning

  return (
    <div className="caltrack-container">
      <style>
        {`
          /* General Styling */
          .caltrack-container {
            min-height: 100vh;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            color:rgb(66, 183, 225);
            background: #f8fafc;
            line-height: 1.6;
          }

          /* Carousel */
          .carousel {
            position: relative;
            height: 500px;
            overflow: hidden;
            background: #e6f0fa;
          }
          .carousel-item {
            position: absolute;
            inset: 0;
            opacity: 0;
            transform: scale(1.05);
            transition: opacity 0.8s ease, transform 0.8s ease;
          }
          .carousel-item.active {
            opacity: 1;
            transform: scale(1);
          }
          .carousel-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            filter: brightness(0.85);
          }
          .carousel-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            text-align: center;
            color: #fff;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
            padding: 1rem;
            max-width: 90%;
          }
          .carousel-content h2 {
            font-size: 2.25rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
            color:rgb(46, 140, 247);
          }
          .carousel-content p {
            font-size: 1.125rem;
            max-width: 500px;
            color: #fff;
          }

          /* Section */
          .section {
            padding: 3.5rem 1rem;
            max-width: 1150px;
            margin: 0 auto;
          }
          .section-title {
            font-size: 2.25rem;
            font-weight: 700;
            color:rgb(51, 140, 234);
            text-align: center;
            margin-bottom: 1rem;
          }
          .section-text {
            font-size: 1.1rem;
            color: #4a5568;
            text-align: center;
            max-width: 700px;
            margin: 0 auto 2rem;
          }

          /* Feature Cards */
          .features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
          }
          .feature-card {
            background: #fff;
            padding: 1.75rem;
            border-radius: 10px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
            text-align: center;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .feature-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 14px rgba(13, 203, 245, 0.15);
          }
          .feature-card h3 {
            font-size: 1.3rem;
            font-weight: 600;
            color:rgb(34, 219, 244);
            margin-bottom: 0.5rem;
          }
          .feature-card p {
            font-size: 0.95rem;
            color: #718096;
          }

          /* Video Section */
          .video-section {
            background: #f1f5f9;
            padding: 3.5rem 1rem;
          }
          .video-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
            max-width: 1150px;
            margin: 0 auto;
          }
          .video-grid video {
            width: 100%;
            border-radius: 10px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
            max-height: 250px;
            object-fit: cover;
            transition: transform 0.3s ease;
          }
          .video-grid video:hover {
            transform: scale(1.03);
          }

          /* CTA Section */
          .cta {
            background: linear-gradient(135deg,rgb(56, 145, 240), #4299e1);
            color: #fff;
            padding: 3.5rem 1rem;
            text-align: center;
          }
          .cta video {
            max-width: 700px;
            width: 100%;
            border-radius: 10px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
            margin: 0 auto 1.5rem;
            max-height: 300px;
          }
          .cta-button {
            display: inline-block;
            background:rgb(0, 0, 0);
            color: #fff;
            font-weight: 600;
            padding: 0.75rem 2rem;
            border-radius: 25px;
            text-decoration: none;
            transition: background 0.3s ease;
          }
          .cta-button:hover {
            background:rgb(14, 6, 6);
          }

          /* Footer */
          .footer {
            background: #1a2e35;
            color: #e2e8f0;
            padding: 2rem 1rem;
            text-align: center;
          }
          .footer-title {
            font-size: 1.5rem;
            font-weight: 600;
            margin-bottom: 0.75rem;
          }
          .footer-text {
            font-size: 1rem;
            margin-bottom: 1rem;
          }
          .footer-links {
            display: flex;
            justify-content: center;
            gap: 1.5rem;
          }
          .footer-links a {
            color: #a0aec0;
            text-decoration: none;
            transition: color 0.3s ease;
          }
          .footer-links a:hover {
            color: #fff;
          }

          /* Animations */
          .animate-on-scroll {
            opacity: 0;
            transform: translateY(20px);
          }
          .animate-on-scroll.slide-in {
            opacity: 1;
            transform: translateY(0);
            transition: opacity 0.7s ease-out, transform 0.7s ease-out;
          }

          /* Responsive */
          @media (max-width: 768px) {
            .carousel {
              height: 350px;
            }
            .carousel-content h2 {
              font-size: 1.75rem;
            }
            .carousel-content p {
              font-size: 1rem;
            }
            .section-title {
              font-size: 1.75rem;
            }
            .video-grid video, .cta video {
              max-height: 200px;
            }
            .features {
              grid-template-columns: 1fr;
            }
          }
        `}
      </style>

      {/* Hero Carousel */}
      <section className="carousel">
        {carouselItems.map((item, i) => (
          <div
            key={i}
            className={`carousel-item ${index === i ? 'active' : ''}`}
          >
            <img src={item.src} alt={item.title} />
            <div className="carousel-content animate-on-scroll">
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Welcome Section */}
      <section className="section">
        <h1 className="section-title animate-on-scroll">Welcome to CalTrack</h1>
        <p className="section-text animate-on-scroll">
          The ultimate calorie tracking app to help you eat smarter and live healthier.
        </p>
        <div className="features">
          {[
            { title: 'Quick Logging', desc: 'Add meals in seconds with our user-friendly interface.' },
            { title: 'Live Stats', desc: 'Track calories and macros in real-time.' },
            { title: 'Smart Insights', desc: 'Receive personalized tips based on your diet.' },
          ].map((item, i) => (
            <div key={i} className="feature-card animate-on-scroll">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Video Showcase */}
      <section className="video-section">
        <div className="video-grid">
          {[video1, video2].map((src, i) => (
            <div key={i} className="animate-on-scroll">
              <video loop autoPlay muted>
                <source src={src} type="video/mp4" />
              </video>
            </div>
          ))}
        </div>
      </section>

      {/* Why CalTrack */}
      <section className="section">
        <h2 className="section-title animate-on-scroll">Why CalTrack?</h2>
        <p className="section-text animate-on-scroll">
          Empower your health journey with tools built for nutrition and progress.
        </p>
        <div className="features">
          {[
            { title: 'Extensive Food Library', desc: 'Access thousands of foods, including Indian dishes.' },
            { title: 'Meal Reminders', desc: 'Stay consistent with smart notifications.' },
            { title: 'Progress Visuals', desc: 'See your journey through charts and summaries.' },
          ].map((item, i) => (
            <div key={i} className="feature-card animate-on-scroll">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="animate-on-scroll">
          <video loop autoPlay muted>
            <source src={video3} type="video/mp4" />
          </video>
          <h2 className="section-title">Begin Your Health Journey</h2>
          <p className="section-text">Join CalTrack today and take control of your nutrition.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="animate-on-scroll">
          <h3 className="footer-title">Stay Connected</h3>
          <p className="footer-text">Join our community for tips, recipes, and challenges.</p>
          <div className="footer-links">
            <a href="https://twitter.com/CalTrackApp" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href="https://instagram.com/CalTrackApp" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://facebook.com/CalTrackApp" target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Slide;