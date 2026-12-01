import Product from "./Product.jsx";

function ProductList() {
  let data = [
    {
      productName: "Laptop",
      price: 40000,
    },
    {
      productName: "Phone",
      price: 30000,
    },
    {
      productName: "Tablet",
      price: 20000,
    },
  ];

  return (
    <>
      {data.map((product, index) => (
        <Product
          key={index}
          productName={product.productName}
          price={product.price}
        />
      ))}
    </>
  );
}

export default ProductList;