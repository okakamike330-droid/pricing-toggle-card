import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./App.css";
import PricingCard from "./components/PricingCard";
import pricingData from "./data/pricingData";

function App() {
  const [yearly, setYearly] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem("theme") === "dark";
});
useEffect(() => {
  localStorage.setItem("theme", darkMode ? "dark" : "light");
}, [darkMode]);

  return (
    <motion.div
  className={`app ${darkMode ? "dark" : ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Our Pricing
      </motion.h1>
      <button
  className="theme-btn"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>

      <div className="toggle-container">
        <span className={!yearly ? "active-label" : ""}>
          Monthly
        </span>

        <label className="switch">
          <input
            type="checkbox"
            checked={yearly}
            onChange={() => setYearly(!yearly)}
          />
          <span className="slider"></span>
        </label>

        <span className={yearly ? "active-label" : ""}>
          Yearly
        </span>
      </div>

      <motion.div
        className="cards"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          delay: 0.3,
        }}
      >
        {pricingData.map((plan) => (
  <PricingCard
    key={plan.id}
    title={plan.title}
    monthlyPrice={plan.monthlyPrice}
    yearlyPrice={plan.yearlyPrice}
    yearly={yearly}
    storage={plan.storage}
    users={plan.users}
    send={plan.send}
    featured={plan.featured}
  />
))}
      </motion.div>
    </motion.div>
  );
}

export default App;