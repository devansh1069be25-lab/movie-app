
// import { useEffect, useState } from "react";
// import "./App.css";

// const App = () => {
//   const [product, setProduct] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);

//   const productPerPage = 4;
//   const totalPage = Math.ceil(product.length / productPerPage);

//   const last = currentPage * productPerPage;
//   const start = last - productPerPage;
//   const productArray = product.slice(start, last);

//   useEffect(() => {
//     const getProduct = async () => {
//       let url = "https://fakestoreapi.com/products";
//       const res = await fetch(url);
//       const data = await res.json();
//       setProduct(data);
//     };

//     getProduct();
//   }, []);

//   return (
//     <>
//       <h1>React Pagination</h1>

//       <div className="productList">
//         {productArray.map((val) => (
//           <div className="product" key={val.id}>
//             <img src={val.image} alt="" />
//             <h3>{val.title}</h3>
//           </div>
//         ))}
//       </div>

//       <button
//         disabled={currentPage === 1}
//         onClick={() => setCurrentPage(currentPage - 1)}
//       >
//         Previous
//       </button>

//       <button
//         disabled={currentPage === totalPage}
//         onClick={() => setCurrentPage(currentPage + 1)}
//       >
//         Next
//       </button>
//     </>
//   );
// };

// export default App;

// import { useEffect, useState } from "react";
// import "./App.css";

// const App = () => {
//   const [product, setProduct] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);

//   const productPerPage = 4;
//   const totalPage = Math.ceil(product.length / productPerPage);

//   const last = currentPage * productPerPage;
//   const start = last - productPerPage;
//   const productArray = product.slice(start, last);

//   useEffect(() => {
//     const getProduct = async () => {
//       let url = "https://fakestoreapi.com/products";
//       const res = await fetch(url);
//       const data = await res.json();
//       setProduct(data);
//     };

//     getProduct();
//   }, []);

//   return (
//     <>
//       <h1>React Pagination</h1>

//       <div className="productList">
//         {productArray.map((val) => (
//           <div className="product" key={val.id}>
//             <img src={val.image} alt="" />
//             <h3>{val.title}</h3>
//           </div>
//         ))}
//       </div>

//       <div className="pagination">
//         {Array.from({ length: totalPage }, (_, index) => (
//           <button
//             key={index + 1}
//             onClick={() => setCurrentPage(index + 1)}
//           >
//             {index + 1}
//           </button>
//         ))}
//       </div>
//     </>
//   );
// };

// export default App;

import { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [product, setProduct] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const productPerPage = 4;
  const totalPage = Math.ceil(product.length / productPerPage);

  const last = currentPage * productPerPage;
  const start = last - productPerPage;
  const productArray = product.slice(start, last);

  useEffect(() => {
    const getProduct = async () => {
      let url = "https://fakestoreapi.com/products";
      const res = await fetch(url);
      const data = await res.json();
      setProduct(data);
    };

    getProduct();
  }, []);

  return (
    <>
      <h1>React Pagination</h1>

      <div className="productList">
        {productArray.map((val) => (
          <div className="product" key={val.id}>
            <img src={val.image} alt="" />
            <h3>{val.title}</h3>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        {Array.from({ length: totalPage }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => setCurrentPage(index + 1)}
            style={{
              backgroundColor:
                currentPage === index + 1 ? "lightblue" : "white",
            }}
          >
            {index + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPage}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default App;
