// src/layouts/A4Page.jsx
import React from 'react';
import './A4Page.css';

const A4Page = ({ children, pageNumber, totalPages }) => {
  return (
    <div className="a4-container">
      <div className="a4-content">
        {children}
      </div>
      <div className="a4-footer">
        Trang {pageNumber}/{totalPages}
      </div>
    </div>
  );
};

export default A4Page;