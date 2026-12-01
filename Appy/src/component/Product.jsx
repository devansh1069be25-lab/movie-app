function Product({ productName, price }) {

  function addToCart() {
    alert(`${productName} added to cart!`);
  }

  return (
    <div>
      <h2>{productName}</h2>
      <p>Price: ₹{price}</p>

      <button onClick={addToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default Product;