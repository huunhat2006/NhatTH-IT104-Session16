import React from "react";
import ProductCardbai7 from "./ProductCardbai7";
import "./ProductListbai7.css";
import img1 from '../assets/1.png'
import img2 from '../assets/2.png'
import img3 from '../assets/3.png'
import img4 from '../assets/4.png'
import img5 from '../assets/5.png'
import img6 from '../assets/6.png'
import img7 from '../assets/7.png'
import img8 from '../assets/8.png'


export default function ProductListbai7() {
  const products = [
    {
      name: "Điện thoại Samsung Galaxy",
      price: "20.000.000",
      image: img1,
    },
    {
      name: "Điện thoại Iphone14 Promax",
      price: "20.500.000",
      image: img2,
    },
    {
      name: "Điện thoại Samsung Galaxy",
      price: "21.000.000",
      image: img3,
    },
    {
      name: "Điện thoại Iphone11 Promax",
      price: "21.500.000",
      image: img4,
    },
    {
      name: "Điện thoại Samsung Galaxy",
      price: "22.000.000",
      image: img5,
    },
    {
      name: "Điện thoại Samsung Galaxy",
      price: "22.500.000",
      image: img6,
    },
    {
      name: "Điện thoại Oppo A9",
      price: "23.000.000",
      image: img7,
    },
    {
      name: "Điện thoại Oppo V5",
      price: "23.500.000",
      image: img8,
    },
  ];

  return (
    <div className="product-listbai7">
      {products.map((item, index) => (
        <ProductCardbai7
          key={index}
          name={item.name}
          price={item.price}
          image={item.image}
        />
      ))}
    </div>
  );
}
