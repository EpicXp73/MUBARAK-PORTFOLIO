"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
type RevealProps = { children: ReactNode; delay?: number; y?: number; className?: string };
export default function Reveal({ children, delay = 0, y = 16, className }: RevealProps) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={reduce ? { duration: 0 } : { duration: .48, delay, ease: [ .22, 1, .36, 1 ] }}>{children}</motion.div>;
}