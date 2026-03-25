import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Styles/Footer.css'; // use a separate footer file

export default function Appfooter() {
  return (
    <footer className="footer bg-primary text-white text-center">
      <div className="container py-3">
        <p className="mb-1">&copy; 2025 CalTrack</p>
        <small>All rights reserved.</small>
      </div>
    </footer>
  );
}
