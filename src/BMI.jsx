import { useRef, useState } from "react";

function BmiText({ bmi }) {
  if (bmi < 18.5)
    return (
      <>
        <h1>Skinny</h1>
        <img src="skn.jpg" alt="Skinny" width="200" />
      </>
    );
  if (bmi < 30)
    return (
      <>
        <h1>Normal</h1>
        <img src="cat.jpg" alt="Normal" width="200" />
      </>
    );
  if (bmi > 29.9)
    return (
      <>
        <h1>Overweight</h1>
        <img src="fatcat.jpg" alt="Overweight" width="200" />
      </>
    );
}

export default function Bmi() {
  const W_InputRef = useRef(null);
  const H_InputRef = useRef(null);
  const [bmi, setBmi] = useState(null);

  function CalculateBmi() {
    let w = parseFloat(W_InputRef.current.value);
    let h = parseFloat(H_InputRef.current.value) / 100; // cm → m
    if (!isNaN(w) && !isNaN(h) && h > 0) {
      setBmi(w / (h * h));
    }
  }

  return (
    <div>
      <h1>BMI Calculator</h1>
      Weight: <input ref={W_InputRef} type="number" /> kg.<br />
      Height: <input ref={H_InputRef} type="number" /> cm.<br />
      <button onClick={CalculateBmi}>Calculate</button>
      {bmi && (
        <>
          <h2>Your BMI is: {bmi.toFixed(2)}</h2>
          <BmiText bmi={bmi} />
        </>
      )}
    </div>
  );
}
