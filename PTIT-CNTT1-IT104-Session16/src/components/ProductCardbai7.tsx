import React from 'react';
import './ProductCardbai7.css';

type Props = {
  image: string;
  name: string;
  price: string;
};

export default function ProductCardbai7({ image, name, price }: Props) {
  return (
    <div className="product-cardbai7">
      <img src={image} alt={name} />
      <h4>{name}</h4>
      <p>{price} ₫</p>
      <button>🛒 Thêm vào giỏ hàng</button>
    </div>
  );
}
