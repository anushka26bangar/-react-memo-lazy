import React, { useState, Suspense, lazy } from "react";

// Lazy load HeavyComponent
const HeavyComponent = lazy(() => import("./components/HeavyComponent"));

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React.memo & Lazy Loading Demo</h1>

      <button onClick={() => setCount(count + 1)}>
        Counter: {count}
      </button>

      <hr />

      <Suspense fallback={<p>Loading heavy component...</p>}>
        <HeavyComponent />
      </Suspense>
    </div>
  );
}
