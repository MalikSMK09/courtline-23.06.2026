import { motion } from 'motion/react';

export default function CountUp({ end, duration = 2, suffix = '', decimals = 0, className = '' }) {
  const format = (count) => {
    const value = decimals > 0 ? count.toFixed(decimals) : Math.round(count).toLocaleString();
    return `${value}${suffix}`;
  };

  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className={className}
    >
      <motion.span
        initial={{ count: 0 }}
        whileInView={{ count: end }}
        viewport={{ once: true }}
        transition={{ duration, ease: 'easeOut', delay: 0.3 }}
        style={{ display: 'inline' }}
      >
        {({ count }) => format(count)}
      </motion.span>
    </motion.span>
  );
}
