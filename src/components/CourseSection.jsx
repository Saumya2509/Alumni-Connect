import React from 'react';
import {
  FaLaptopCode,
  FaNetworkWired,
  FaMicrochip,
  FaDraftingCompass
} from 'react-icons/fa';

const courses = [
  {   name: "Computer Engineering", icon: <FaLaptopCode size={40} /> },
  { name: "Information Technology", icon: <FaNetworkWired size={40} /> },
  { name: "Electronics & Communication", icon: <FaMicrochip size={40} /> },
  { name: "Civil Engineering", icon: <FaDraftingCompass size={40} /> },
];

function CoursesSection() {
  const sectionStyle = {
    padding: '60px 20px',
    background: '#f0f4f8',
    textAlign: 'center',
  };

  const titleStyle = {
    marginBottom: '40px',
    fontWeight: 'bold',
    fontSize: '32px',
    color: '#333',
  };

  const cardContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '30px',
  };

  const cardStyle = {
    background: 'white',
    padding: '30px 20px',
    borderRadius: '20px',
    width: '260px',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
  };

  const iconStyle = {
    color: '#0d6efd',
    marginBottom: '15px',
  };

  const cardHoverStyle = {
    transform: 'translateY(-6px)',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
  };

  const handleHover = (e, hover) => {
    Object.assign(e.currentTarget.style, hover ? cardHoverStyle : cardStyle);
  };

  return (
    <div style={sectionStyle}>
      <h2 style={titleStyle}>Courses Offered</h2>
      <div style={cardContainerStyle}>
        {courses.map((course, index) => (
          <div
            key={index}
            style={cardStyle}
            onMouseEnter={(e) => handleHover(e, true)}
            onMouseLeave={(e) => handleHover(e, false)}
          >
            <div style={iconStyle}>{course.icon}</div>
            <h5 style={{ marginTop: '10px', fontWeight: '600', color: '#333' }}>{course.name}</h5>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CoursesSection;
