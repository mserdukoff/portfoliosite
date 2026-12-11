"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useStillMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type Token = {
  id: string;
  text: string;
  pos: string;
  note: string;
};

export type Arc = {
  from: number;
  to: number;
  label: string;
};

export type Parse = {
  label: string;
  lang: string;
  tokens: Token[];
  arcs: Arc[];
  /** The token selected when the tree first renders. */
  head: number;
};

const tokens: Token[] = [
  { id: "l", text: "L'", pos: "Pronoun", note: "Object clitic. Stands in for the person being made to speak." },
  { id: "ho", text: "ho", pos: "Auxiliary", note: "Present of avere. Builds the passato prossimo." },
  { id: "fatta", text: "fatta", pos: "Past participle", note: "Agrees in gender with the clitic. The structural head of the clause." },
  { id: "parlare", text: "parlare", pos: "Infinitive", note: "The caused action. Depends on fatta." },
  { id: "in", text: "in", pos: "Preposition", note: "Marks the language as an oblique." },
  { id: "italiano", text: "italiano", pos: "Noun", note: "What is being spoken." },
];

const arcs: Arc[] = [
  { from: 0, to: 2, label: "obj" },
  { from: 1, to: 2, label: "aux" },
  { from: 3, to: 2, label: "xcomp" },
  { from: 4, to: 5, label: "case" },
  { from: 5, to: 3, label: "obl" },
];

const italian: Parse = {
  label: "Dependency tree for the Italian sentence L'ho fatta parlare in italiano",
  lang: "it",
  tokens,
  arcs,
  head: 2,
};

const COL = 72;
const ORIGIN_X = 36;
const BASE_Y = 118;

function center(index: number) {
  return ORIGIN_X + index * COL;
}

function arcLift(from: number, to: number) {
  return Math.min(86, 28 + Math.abs(center(to) - center(from)) * 0.28);
}

function arcPath(from: number, to: number) {
  const x1 = center(from);
  const x2 = center(to);
  const mid = (x1 + x2) / 2;
  return `M ${x1} ${BASE_Y - 18} Q ${mid} ${BASE_Y - 18 - arcLift(from, to)} ${x2} ${BASE_Y - 18}`;
}

function labelY(arc: Arc) {
  return BASE_Y - 18 - arcLift(arc.from, arc.to) / 2 - 6;
}

export function ParseTree({ parse = italian, className }: { parse?: Parse; className?: string }) {
  const still = useStillMotion();
  const [active, setActive] = useState(parse.head);
  const { tokens, arcs } = parse;
  const token = tokens[active];
  const top = Math.min(...arcs.map(labelY)) - 14;

  return (
    <div className={cn("select-none", className)}>
      <svg
        viewBox={`0 ${top} ${ORIGIN_X * 2 + (tokens.length - 1) * COL} ${128 - top}`}
        className="mx-auto h-auto w-full"
        style={{ maxWidth: `${tokens.length * 7.5}rem` }}
        role="img"
        aria-label={parse.label}
      >
        {arcs.map((arc, i) => {
          const related = arc.from === active || arc.to === active;
          return (
            <g key={`${arc.label}-${arc.from}`}>
              <motion.path
                d={arcPath(arc.from, arc.to)}
                fill="none"
                stroke="currentColor"
                strokeWidth={related ? 1.6 : 1}
                className={related ? "text-seal" : "text-rule"}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={still ? { duration: 0 } : { duration: 0.7, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] }}
              />
              <text
                x={(center(arc.from) + center(arc.to)) / 2}
                y={labelY(arc)}
                textAnchor="middle"
                className={related ? "fill-seal" : "fill-mute"}
                fontSize="9"
                fontFamily="var(--font-spacemono)"
              >
                {arc.label}
              </text>
            </g>
          );
        })}
        {tokens.map((item, index) => {
          const x = center(index);
          const on = index === active;
          return (
            <g key={item.id}>
              <circle
                cx={x}
                cy={BASE_Y}
                r={on ? 5 : 3.5}
                className={on ? "fill-seal" : "fill-ink"}
              />
            </g>
          );
        })}
      </svg>
      <div
        lang={parse.lang}
        className="mx-auto mt-1 flex justify-between gap-1"
        style={{ maxWidth: `${tokens.length * 7.5}rem` }}
      >
        {tokens.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              "group min-w-0 flex-1 cursor-pointer rounded-full border px-1 py-1 text-center text-base transition-colors",
              index === active
                ? "border-ink bg-ink text-paper"
                : "border-rule-2 bg-paper text-ink-2 hover:border-ink hover:text-ink"
            )}
            aria-pressed={index === active}
          >
            <span
              className={cn(
                "inline-block px-1 transition-colors",
                ""
              )}
            >
              {item.text}
            </span>
          </button>
        ))}
      </div>
      <div className="mt-4 min-h-[4.5rem]">
        <p className="label">
          {token.pos}
        </p>
        <p className="mt-1 italic leading-6 text-mute">{token.note}</p>
      </div>
    </div>
  );
}
