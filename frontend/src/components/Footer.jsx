import React from 'react';

const Footer = () => {
  return (
    <footer style={footerStyle}>
      <p>&copy; 2024 Progress Monitor. All rights reserved.</p>
    </footer>
  );
};

const footerStyle = {
  backgroundColor: '#215681',
  color: '#fff',
  textAlign: 'center',
  padding: '1rem',
  position: 'fixed',
  left: '0',
  bottom: '0',
  width: '100%',
  // marginBottom: "0px"
};

export default Footer;
