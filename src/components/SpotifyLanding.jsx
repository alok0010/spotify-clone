import React from 'react';
import './SpotifyLanding.css'; // CSS in a separate file

const SpotifyLanding = () => {
  return (
       <footer class="spotify-footer">
    <div class="footer-columns">
      <div class="column">
        <h4>Company</h4>
        <ul>
          <li>About</li>
          <li>Jobs</li>
          <li>For the Record</li>
        </ul>
      </div>
      <div class="column">
        <h4>Communities</h4>
        <ul>
          <li>For Artists</li>
          <li>Developers</li>
          <li>Advertising</li>
          <li>Investors</li>
          <li>Vendors</li>
        </ul>
      </div>
      <div class="column">
        <h4>Useful links</h4>
        <ul>
          <li>Support</li>
          <li>Free Mobile App</li>
          <li>Popular by Country</li>
        </ul>
      </div>
      <div class="column">
        <h4>Spotify Plans</h4>
        <ul>
          <li>Premium Individual</li>
          <li>Premium Duo</li>
          <li>Premium Family</li>
          <li>Premium Student</li>
          <li>Spotify Free</li>
        </ul>
      </div>
      <div class="column social-column">
        <div class="social-icons">
          <i class="fab fa-instagram"></i>
          <i class="fab fa-twitter"></i>
          <i class="fab fa-facebook-f"></i>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      © 2025 Spotify AB
    </div>
  </footer>

  );
};

export default SpotifyLanding;

