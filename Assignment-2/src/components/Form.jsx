
import { useState } from "react";

function Form() {
  const [name, setName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    alert("Welcome " + name);

    setName("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Student Registration</h3>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form;
