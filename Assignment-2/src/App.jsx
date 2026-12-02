
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

function App() {
  const [count, setCount] = useState(0);

  const students = [
    { name: "Sandhiya", department: "CSE", year: "III Year" },
    { name: "Vinitha", department: "CSE", year: "III Year" },
    { name: "Sai", department: "IT", year: "II Year" }
  ];

  return (
    <div>
      <Header />

      <h2 id="home">Welcome to My React Website</h2>

      <h2 id="students">Student Details</h2>

      <div className="cards">
        {students.map((student, index) => (
          <Card
            key={index}
            name={student.name}
            department={student.department}
            year={student.year}
          />
        ))}
      </div>

      {/* <h2>Counter: {count}</h2> */}

      <h2 className="counter">Counter: {count}</h2>

      <Button
        text="Click Me"
        onClick={() => setCount(count + 1)}
      />

      <div id="contact">
        <Form />
      </div>

      <Footer />
    </div>
  );
}

export default App;
