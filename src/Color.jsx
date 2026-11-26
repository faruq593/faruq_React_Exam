import { useState } from "react";

const Color = () => {
  const [color, setColor] = useState("#b06161");
  let handleChangeColor = () => {
    let randomColor = "#" + Math.floor(Math.random() * 10055454).toString(16);
    setColor(randomColor);
  };

  return (
    <div
      style={{
        width: "200px",
        height: "200px",
        backgroundColor: color,
        borderRadius: "5px",
        paddingTop: "100px",
        boxSizing: "border-box",
        padding: "20px",
        borderRadius: "15px",
        position: "relative",
        left: "50px",
        margin: "5px 0",
      }}
    >
      <p>{color}</p>
      <button
        style={{ position: "relative", bottom: "0" }}
        onClick={handleChangeColor}
      >
        Change Color
      </button>
    </div>
  );
};

export default Color;
