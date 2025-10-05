import React from "react";
import "./PageStyles.css";

function About() {
  return (
    <section className="about page">
      <h1>About</h1>
      <p>
        TaskFlow is a simple and user-friendly task manager web application. It
        helps users manage their daily tasks by allowing them to add, edit,
        delete, and filter tasks. The built-in calendar makes it easy to track
        deadlines.
      </p>
      <h2>Made with:</h2>
      <ul className="about-list">
        <li>Casiño</li>
        <li>Paradero</li>
        <li>Santos</li>
      </ul>
    </section>
  );
}

export default About;
