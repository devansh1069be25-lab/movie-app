// function product(){
//     return(
//         <>
//         <img src={props.image} alt=""/>
//         <h1>{props.price}</h1>

//         </>
//     )
// }
// export defult product;
function Product(props) {
  return (
    <>
      <img src={props.image} alt="" />
      <h1>{props.price}</h1>
    </>
  );
}

export default Product;