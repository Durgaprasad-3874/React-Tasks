import React from "react";
import EmployeeCard from "./EmployeeCard";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Employee Details</h1>

      <div className="card-container">
        <EmployeeCard
          name="Durga Prasad"
          age="24"
          role="React Developer"
          location="Salem"
          skills="React, JavaScript, HTML, CSS"
        />

        <EmployeeCard
          name="Rahul"
          age="22"
          role="QA Tester"
          location="Chennai"
          skills="Manual Testing, Selenium, Java"
        />

        <EmployeeCard
          name="Sneha"
          age="23"
          role="UI Designer"
          location="Bangalore"
          skills="Figma, Photoshop, UI/UX"
        />
      </div>
    </div>
  );
}

export default App;