import React from 'react';
import './Headerbai7.css';

export default function Headerbai7() {
  return (
    <div className="headerbai7">
      <div>
        <span className="nav-item">Trang chủ</span>
        <span className="nav-item">Danh sách sản phẩm</span>
      </div>
      <div className="cart-icon">
        🛒 <span className="cart-count">3</span>
      </div>
    </div>
  );
}
