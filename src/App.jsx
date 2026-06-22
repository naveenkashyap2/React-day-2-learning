//-------------------------State in React.js ---------------------\\

// useState;
// useEffect;
// useRef;
// useContext;
// useMemo;
// useCallback;
// useReducer;

//-----------------------------------useState------------------------------------------\\

// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     </>
//   );
// }

// export default App;

//--------------------------------------useEffect--------------------------------------------\\

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("Count Changed:", count);
//   }, [count]);

//   return (
//     <>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>
//         Increment
//       </button>
//     </>
//   );
// }

// export default App;

//---------------------------------------------useRef--------------------------------\\

// import { useRef } from "react";

// function App() {
//   const inputRef = useRef();

//   return (
//     <>
//       <input ref={inputRef} />

//       <button onClick={() => inputRef.current.focus()}>Focus Input</button>
//     </>
//   );
// }

// export default App;

//---------------------------useContext---------------------------\\

// import { createContext, useContext } from "react";

// const UserContext = createContext();

// function Child() {
//   const user = useContext(UserContext);

//   return <h1>{user}</h1>;
// }

// function App() {
//   return (
//     <UserContext.Provider value="Naveen">
//       <Child />
//     </UserContext.Provider>
//   );
// }

// export default App;

//-------------------------------useMemo-------------------------------\\

// import { useState, useMemo } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   const square = useMemo(() => {
//     console.log("Calculating...");
//     return count * count;
//   }, [count]);

//   return (
//     <>
//       <h1>Count: {count}</h1>
//       <h1>Square: {square}</h1>

//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     </>
//   );
// }

// export default App;

//--------------------------------------------useCallback----------------------------------------\\

// import { useState, useCallback } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   const handleClick = useCallback(() => {
//     console.log("Clicked");
//   }, []);

//   return (
//     <>
//       <h1>{count}</h1>

//       <button onClick={() => setCount(count + 1)}>Count</button>

//       <button onClick={handleClick}>Click Me</button>
//     </>
//   );
// }

// export default App;

//------------------------------------------useReducer----------------------------\\

// import { useReducer } from "react";

// const reducer = (state, action) => {
//   switch (action.type) {
//     case "INCREMENT":
//       return { count: state.count + 1 };

//     case "DECREMENT":
//       return { count: state.count - 1 };

//     default:
//       return state;
//   }
// };

// function App() {
//   const [state, dispatch] = useReducer(reducer, { count: 0 });

//   return (
//     <>
//       <h1>{state.count}</h1>

//       <button onClick={() => dispatch({ type: "INCREMENT" })}><h1>+</h1></button>
// <br />
//       <button onClick={() => dispatch({ type: "DECREMENT" })}><h1>-</h1></button>
//     </>
//   );
// }

// export default App;

//-----------------------------------------------------------\\

// import Ram from "./Ram";

// function App() {
//   const [fruit, setFruit] = useState("Apple");
//   const [count, setCount] = useState(0);

//   const handleFruit = () => {
//     setFruit("Mango");
//   };

//   const handleCount = () => {
//     setCount(count + 1);
//   };

//   return (
//     <div
//       style={{
//         textAlign: "center",
//         marginTop: "50px",
//         fontFamily: "Arial",
//       }}
//     >
//       <h1>State in React</h1>

//       <h2>Fruit: {fruit}</h2>
//       <h2>Count: {count}</h2>

//       <button onClick={handleFruit}>Change Fruit Name</button>

//       <br />
//       <br />

//       <button onClick={handleCount}>Increase Count</button>

//       <hr />

//       <Ram />
//     </div>
//   );
// }

// export default App;

//----------------------------------------Toggle in React.js------------------------\\

// function App(){
//   const [lo, setLo] = useState(true);

//   const toggleData = () => {
//      setLo(!lo);
//   };
//   return (
//     <div>
//       <h1>Toggle topic</h1>

//       <button onClick={toggleData}>{lo ? "Dekho" : "Na Dekho"}</button>
//       {lo && (
//         <>
//           <h1>Hello kaise ho </h1>
//           <h3>kaise ho bhiyo aaj tum</h3>
//         </>
//       )}
//     </div>
//   );
// }

// export default App;

//----------------------multiconditional  or else if-------------------------------\\

// import { useState } from "react";
import { useState } from "react";

// function App() {
//   const [marks, setMarks] = useState(85);

//   let result = "";

//   if (marks >= 90) {
//     result = "Grade A+";
//   } else if (marks >= 80) {
//     result = "Grade A";
//   } else if (marks >= 70) {
//     result = "Grade B";
//   } else if (marks >= 60) {
//     result = "Grade C";
//   } else {
//     result = "Fail";
//   }

//   return (
//     <div>
//       <h1>Marks: {marks}</h1>
//       <h2>{result}</h2>
//     </div>
//   );
// }

// export default App;



//----------------------------start-17 lecture----------------------\\
import Ram from "./Ram"
function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Multiple Condition in React JS</h1>
      <Ram/>

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 10)}>Counter</button>

      {count === 0 ? (
        <h1>Condition 0</h1>
      ) : count === 10 ? (
        <h1>Condition 10</h1>
      ) : count === 20 ? (
        <h1>Condition 20</h1>
      ) : count === 30 ? (
        <h1>Condition 30</h1>
      ) : (
        <h1>Other Condition</h1>
      )}
    </div>
  );
}

export default App;