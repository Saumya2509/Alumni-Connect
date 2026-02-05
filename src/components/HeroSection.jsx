import React from 'react';
import image from '../assets/slider.jpg';
function HeroSection() {
  return (
    <div className="hero-section text-white text-center p-5" style={{ backgroundImage:  `url(${image})`, backgroundSize: 'cover', height: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <h1 className="display-3 fw-bold" style={{ fontSize: '4rem' ,color:"white"}}>Welcome to SCET</h1>
      <p className="lead" style={{ fontSize: '2rem' ,color:"white"}}>Empowering the Future Through Education</p>
      <div>
         <a href="/apply"><button className="btn btn-primary m-2">Apply Now</button></a>
        <button className="btn btn-outline-light m-2">Explore Courses</button>
      </div>
    </div>
  );
}

export default HeroSection;