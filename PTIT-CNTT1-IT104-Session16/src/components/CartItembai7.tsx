import React from "react";
import "./CartItembai7.css";
import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";

export default function CartItembai7() {
  return (
    <div className="cart-itembai7">
      <div className="cart">
        <img src={img1} alt="product" />
        <span>Điện thoại Samsung Galaxy</span>
        <div className="quantity">
          <button>+</button>
          <span>1</span>
          <button>-</button>
        </div>
        <button className="delete">🗑</button>
      </div>
      <div className="cart">
        <img src={img2} alt="product" />
        <span>Điện thoại Iphone14</span>
        <div className="quantity">
          <button>+</button>
          <span>1</span>
          <button>-</button>
        </div>
        <button className="delete">🗑</button>
      </div>
      <div className="cart">
        <img src={img3} alt="product" />
        <span>Điện thoại Samsung Galaxy</span>
        <div className="quantity">
          <button>+</button>
          <span>1</span>
          <button>-</button>
        </div>
        <button className="delete">🗑</button>
      </div>
    </div>
  );
}
