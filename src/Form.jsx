import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [submitName, setSubmitName] = useState("");


  return (
    <div
      style={{
        width: "150px",
        textAlign: "center",
        margin: "20px 0",
        backgroundColor: "#5c5858",
        padding: "40px",
        borderRadius: "15px",
        position: "relative",
        left: "50px",
      }}
    >
      <h2>Input Username</h2>
      <form>
        <div>
          <label style={{color: "black"}} htmlFor="name">Name</label>
          <input
            style={{ marginBottom: "20px" }}
            id="name"
            name="name"
            type="text"
            value={name}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Form;
