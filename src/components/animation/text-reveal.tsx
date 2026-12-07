"use client";

import { Fragment } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { duration, ease, stagger } from "@/animations/transitions";
import { inViewOnce } from "@/animations/presets";

type Segment = { text: string; className?: string };

type TextRevealProps = {
  /**
   * `string` → split by `by`. Array → each entry is one line (use for
   * headings with intentional breaks or mixed styling such as an italic line).
   */
  text: string | (string | Segment)[];
  by?: "words" | "lines" | "chars";
  as?: "h1" | "h2" | "h3" | "p" | "span" | "blockquote";
  className?: string;
  delay?: number;
  onMount?: boolean;
  id?: string;
};

const toSegment = (s: string | Segment): Segment => (typeof s === "string" ? { text: s } : s);

/**
 * Masked typographic entrance. The accessible name is the plain text
 * (sr-only); the split visual copy is aria-hidden so screen readers never read
 * fragments.
 */
export function TextReveal({ text, by = "words", as = "h2", className, delay = 0, onMount = false, id }: TextRevealProps) {
  const Tag = as;
  const lines: Segment[] = Array.isArray(text) ? text.map(toSegment) : [{ text }];
  const plain = lines.map((l) => l.text).join(" ");
  const unitStagger = by === "chars" ? stagger.chars : by === "lines" ? stagger.lines : stagger.words;
  const trigger = onMount ? { animate: "visible" } : { whileInView: "visible", viewport: inViewOnce };

  const unit = (content: string, key: string, extra?: string) => (
    <span key={key} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
      <motion.span
        className={cn("nm-reveal inline-block will-change-transform", extra)}
        variants={{
          hidden: { y: "105%", opacity: 0 },
          visible: { y: "0%", opacity: 1, transition: { duration: duration.slow, ease: ease.outExpo } },
        }}
      >
        {content}
      </motion.span>
    </span>
  );

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{plain}</span>
      <motion.span
        aria-hidden
        className="block"
        initial="hidden"
        {...trigger}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: unitStagger, delayChildren: delay } } }}
      >
        {lines.map((line, li) => {
          if (by === "lines") {
            return (
              <span key={li} className="block">
                {unit(line.text, `l${li}`, line.className)}
              </span>
            );
          }
          const parts = by === "chars" ? Array.from(line.text) : line.text.split(" ");
          return (
            <span key={li} className={cn(Array.isArray(text) && "block")}>
              {parts.map((p, pi) => (
                <Fragment key={pi}>
                  {unit(p === " " ? " " : p, `${li}-${pi}`, line.className)}
                  {by === "words" && pi < parts.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}
