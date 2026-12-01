import {useSelector, useDispatch} from 'react-redux';

import './App.css';
const App = () => {

 
    let {product, loading, error} = useSelector((state) => state.items);  
    const dispatch = useDispatch();
    
    if(loading){
        return <h1>Loading...</h1>
    }
    if(error){
        return <h1>Error: {error}</h1>
    }

    return (<>
      <div className='product-container'>
      <button onClick={() => dispatch()}>Add to Cart</button>
    </div>
    </>
    )}

export default App;