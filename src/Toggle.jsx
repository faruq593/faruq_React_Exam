import { useState } from "react";

function Toggle() {
  const [greet, setGreet] = useState("Hello World");
  const [btnTxt, setBtnTxt] = useState(true);

   const handleGreet = () => {
     setBtnTxt(!btnTxt);
     if (btnTxt) {
       setGreet("");
     } else {
       setGreet("Hello World");
     }
   };
  return (
    <div
      style={{
        width: "300px",
        textAlign: "center",
        margin: "5px 0",
        backgroundColor: "#1e1c1c",
        padding: "20px",
        borderRadius: "15px",
      }}
    >
      <h2 style={{ color: "#f0f0f0" }}>{greet}</h2>
      <button onClick={handleGreet}>{btnTxt ? "Hide" : "Show"}</button>
    </div>
  );
}

export default Toggle;
