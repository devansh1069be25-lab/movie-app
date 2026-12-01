import React from "react";

const Price = () => {

  const Cart = [
    {
      productName: "Laptop",
      price: 40000
    },
    {
      productName: "Phone",
      price: 30000
    },
    {
      productName: "Tablet",
      price: 20000
    }
  ];

  const subtotal = Cart.reduce((total, product) => {
    return total + product.price;
  }, 0);

  return (
    <div>
      <h2>Cart</h2>

      {Cart.map((product, index) => (
        <p key={index}>
          {product.productName} - ₹{product.price}
        </p>
      ))}

      <hr />

      <h2>Subtotal: ₹{subtotal}</h2>
    </div>
  );
};

export default Price;