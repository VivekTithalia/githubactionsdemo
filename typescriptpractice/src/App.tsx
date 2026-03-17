import { useState } from "react";

const App = () => {
  const [count, setCount] = useState<number>(0);
  return (
    <>
      <h1>count {count}</h1>
      <button onClick={() => setCount(count + 1)}>increment</button>
    </>
  );
};
export default App;
