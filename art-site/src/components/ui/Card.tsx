"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export default function Card({
  children,
  className = "",
  hover = false,
  onClick,
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02 } : undefined}
      onClick={onClick}
      className={`
        bg-brand-gray-900/50 border border-brand-gray-700 rounded-lg p-6
        ${hover ? "cursor-pointer hover:border-brand-silver transition-colors" : ""}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
