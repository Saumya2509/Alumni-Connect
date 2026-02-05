import React from 'react';

function AboutSection() {
  const containerStyle = {
    backgroundColor: '#f9fafb',
    padding: '60px 20px',
    display: 'flex',
    justifyContent: 'center',
  };

  const contentStyle = {
    maxWidth: '900px',
    backgroundColor: '#ffffff',
    padding: '40px',
    borderRadius: '20px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
  };

  const headingStyle = {
    fontSize: '32px',
    fontWeight: '700',
    marginBottom: '20px',
    color: '#2c3e50',
  };

  const leadStyle = {
    fontSize: '18px',
    fontWeight: '500',
    color: '#34495e',
    marginBottom: '20px',
  };

  const paragraphStyle = {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#555',
    marginBottom: '15px',
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <h2 style={headingStyle}>About Our College</h2>
        <p style={leadStyle}>
          Sarvajanik College of Engineering and Technology (SCET) is committed to excellence in education, innovation, and research.
        </p>
        <p style={paragraphStyle}>
          SCET, being one of the institutes of the largest philanthropic society in the country, has a strong foundation of values and commitment to building a progressive civilization. Located in the heart of the city, SCET enrolls more than 2800 students across 9 UG and 6 PG engineering and MCA programs under Sarvajanik University (formerly GTU until 2021).
        </p>
        <p style={paragraphStyle}>
          Since 1995, SCET has continuously upgraded its resources, both in human capital and infrastructure. It fosters innovative minds that have achieved distinction in the academic and technical education sphere, striving to become one of India’s premier academic institutes.
        </p>
      </div>
    </div>
  );
}

export default AboutSection;
