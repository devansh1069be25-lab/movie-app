import { useSelector, useDispatch } from "react-redux";

import { increase, decrease } from "./assets/component/counterSlice";

function App() {

    const count = useSelector((state) => state.counter.count);

    const dispatch = useDispatch();

    return (
        <div>

            <h1>Redux Counter</h1>

            <h2>{count}</h2>

            <button onClick={() => dispatch(increase())}>
                Increase
            </button>

            <button onClick={() => dispatch(decrease())}>
                Decrease
            </button>

        </div>
    );
}

export default App;