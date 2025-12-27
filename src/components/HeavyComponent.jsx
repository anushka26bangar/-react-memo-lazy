import React from "react";

function HeavyComponent() {
  console.log("HeavyComponent rendered"); // verify render

  // Simulate heavy UI
  const items = Array.from({ length: 1000 }, (_, i) => i + 1);

  return (
    <div>
      <h2>Heavy Component Loaded</h2>
      <ul style={{ maxHeight: "200px", overflowY: "scroll" }}>
        {items.map((item) => (
          <li key={item}>Item {item}</li>
        ))}
      </ul>
    </div>
  );
}

// Wrap with React.memo to prevent re-renders when props/state do not change
export default React.memo(HeavyComponent);
