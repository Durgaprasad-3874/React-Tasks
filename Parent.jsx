import React from "react";
import Child from "./Child";

function Parent() {
  return (
    <div className="container">
      <h1 className="title">Employee Details</h1>

      <div className="card-wrapper">

        <Child
          name="Durga Prasad"
          age={25}
          role="Frontend Developer"
          location="Hyderabad"
          skills="React, JavaScript, CSS"
        />

        <Child
          name="Naveen"
          age={27}
          role="Backend Developer"
          location="Bangalore"
          skills="Java, Spring Boot, MySQL"
        />

        <Child
          name="Yuvaraj"
          age={25}
          role="UI/UX Designer"
          location="Chennai"
          skills="Figma, Photoshop, Canva"
        />

        <Child
          name="pradeep"
          age={23}
          role="Cloud Engineer"
          location="Hyderabad"
          skills="AWS, Azure, Docker"
        />

        <Child
          name="jitthu"
          age={21}
          role="Java full Stack Developer"
          location="Delhi"
          skills="Java, Sql, Spring"
        />

        <Child
          name="Chaithu"
          age={22}
          role="Python full Stack Developer"
          location="Mumbai"
          skills="Pyhton, Django, Flask"
        />

        <Child
          name="dillep"
          age={27}
          role="Python full Stack Developer"
          location="Mumbai"
          skills="Pyhton, Django, Flask"
        />

        <Child
          name="Vamsi"
          age={20}
          role=".Net Developer"
          location="Mumbai"
          skills=".Net, Sql, Flask"
        />

        <Child
          name="Yugesh"
          age={23}
          role="Software Developer"
          location="Goa"
          skills="Pyhton, Django, Flask"
        />

        <Child
          name="Bhanu"
          age={25}
          role="System Engineer"
          location="Mumbai"
          skills="Excel, Power BI, Linux"
        />
      </div>
    </div>
  );
}

export default Parent;