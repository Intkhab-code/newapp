import { useRef } from "react";

function App() {
  const count = useRef(0);

  function increase() {
    count.current++;
    <p>{count.current}</p>
  }

  return (
    <>
      <button onClick={increase}>Increase</button>
    </>
  );
}

export default App;
