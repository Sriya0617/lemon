import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    diners: 1,
    name: "",
    contact: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.date || !formData.time || !formData.name || !formData.contact) {
      alert("Please fill out all required fields.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="app">
      <header>
        <h1>🍋 Little Lemon Restaurant</h1>
        <h2>Reserve a Table</h2>
      </header>

      {!submitted ? (
        <form className="booking-form" onSubmit={handleSubmit}>
          <label>
            Date:
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Time:
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Number of Diners:
            <input
              type="number"
              name="diners"
              min="1"
              max="10"
              value={formData.diners}
              onChange={handleChange}
            />
          </label>

          <label>
            Full Name:
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Contact Info:
            <input
              type="email"
              name="contact"
              placeholder="you@example.com"
              value={formData.contact}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit">Reserve Table</button>
        </form>
      ) : (
        <div className="confirmation">
          <h2>✅ Reservation Confirmed!</h2>
          <p>
            Thank you, {formData.name}! Your table for {formData.diners} on{" "}
            {formData.date} at {formData.time} has been reserved.
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
