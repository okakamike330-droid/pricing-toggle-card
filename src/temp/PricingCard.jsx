import { motion } from "framer-motion";
function PricingCard({
  title,
  monthlyPrice,
  yearlyPrice,
  yearly,
  storage,
  users,
  send,
  featured,
}) {
  return (
    <motion.div
      className={`card ${featured ? "featured" : ""}`}
      whileHover={{
        scale: 1.05,
        y: -10,
      }}
      transition={{
        duration: 0.3,
      }}
    >
      <h2>{title}</h2>
      <motion.h1
  key={yearly ? yearlyPrice : monthlyPrice}
  initial={{ opacity: 0, y: -15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
  ${yearly ? yearlyPrice : monthlyPrice}
</motion.h1>
      <ul>
        <li>{storage}</li>
        <li>{users}</li>
        <li>{send}</li>
      </ul>
      <button>Learn More</button>
    </motion.div>
  );
}

export default PricingCard;