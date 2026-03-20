import { useMemo, useId, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { flare } from "../data/flare";
import { filterTreeRoot } from "../utils/filterTree";
import { computePack } from "../utils/computePack";

const WIDTH = 600;
const HEIGHT = 600;
const SPRING = { type: "spring", stiffness: 80, damping: 18 };
const ZOOM_PADDING = 30;

function topArc(cx, cy, r) {
  return `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
}

function computeViewBox(nodes, focus) {
  if (!focus || focus.length === 0) {
    return `0 0 ${WIDTH} ${HEIGHT}`;
  }

  const focusNodes = nodes.filter((n) => focus.includes(n.data.name));
  if (focusNodes.length === 0) {
    return `0 0 ${WIDTH} ${HEIGHT}`;
  }

  let minX = Infinity,
    minY = Infinity,
    maxX = -Infinity,
    maxY = -Infinity;

  for (const n of focusNodes) {
    minX = Math.min(minX, n.x - n.r);
    minY = Math.min(minY, n.y - n.r);
    maxX = Math.max(maxX, n.x + n.r);
    maxY = Math.max(maxY, n.y + n.r);
  }

  minX -= ZOOM_PADDING;
  minY -= ZOOM_PADDING;
  maxX += ZOOM_PADDING;
  maxY += ZOOM_PADDING;

  const w = maxX - minX;
  const h = maxY - minY;

  // Make it square to avoid distortion — don't zoom tighter than 60% of the SVG
  const MIN_SIZE = WIDTH * 0.6;
  const size = Math.max(w, h, MIN_SIZE);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  return `${cx - size / 2} ${cy - size / 2} ${size} ${size}`;
}

export function CirclePack({ step }) {
  const uid = useId();
  const prevNodesRef = useRef(null);
  const isOff = step.nodes === null;

  const nodes = useMemo(() => {
    if (!step.nodes) return [];
    const filtered = filterTreeRoot(flare, step.nodes);
    if (!filtered) return [];
    const result = computePack(filtered, WIDTH, HEIGHT).filter(
      (n) => !n.data.name.startsWith("__")
    );
    prevNodesRef.current = result;
    return result;
  }, [step]);

  const displayNodes = isOff ? prevNodesRef.current || [] : nodes;
  const tvOff = isOff;
  const viewBox = computeViewBox(nodes, step.focus || []);

  return (
    <motion.svg
      animate={{ viewBox }}
      transition={{ type: "spring", stiffness: 60, damping: 20 }}
      width={WIDTH}
      height={HEIGHT}
    >
      <AnimatePresence>
        {!tvOff &&
          displayNodes.map((node) => {
            const isLiteral = node.data.literal;
            const isContainer = !!node.children;
            const isHighlighted =
              step.highlight && step.highlight.includes(node.data.name);
            const pathId = `${uid}-${node.data.name}`;

            return (
              <motion.g key={node.data.name}>
                <motion.circle
                  initial={{
                    cx: WIDTH / 2,
                    cy: HEIGHT / 2,
                    r: 0,
                    opacity: 0,
                  }}
                  animate={{
                    cx: node.x,
                    cy: node.y,
                    r: node.r,
                    opacity: 1,
                  }}
                  exit={{
                    cx: WIDTH / 2,
                    cy: HEIGHT / 2,
                    r: 0,
                    opacity: 0,
                  }}
                  transition={SPRING}
                  fill={
                    isLiteral ? "#d0e0f0" : isContainer ? "none" : "#f0f0f0"
                  }
                  stroke={
                    isLiteral ? "#7ba4cc" : isContainer ? "#999" : "#ccc"
                  }
                  strokeWidth={isLiteral ? 1.5 : isContainer ? 1.5 : 1}
                  strokeDasharray={
                    isContainer && node.data.name !== "boolean"
                      ? "5 3"
                      : undefined
                  }
                />
                {isHighlighted && (
                  <motion.circle
                    initial={{ cx: node.x, cy: node.y, r: node.r + 4, opacity: 0 }}
                    animate={{
                      cx: node.x,
                      cy: node.y,
                      r: [node.r + 4, node.r + 10, node.r + 4],
                      opacity: [0, 1, 1],
                    }}
                    transition={{
                      r: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
                      opacity: { duration: 0.3 },
                    }}
                    fill="none"
                    stroke="#e74c3c"
                    strokeWidth={2}
                  />
                )}
                {node.r > 15 && isContainer && (
                  <>
                    <motion.path
                      id={pathId}
                      initial={{
                        d: topArc(WIDTH / 2, HEIGHT / 2, 0),
                        opacity: 0,
                      }}
                      animate={{
                        d: topArc(node.x, node.y, node.r - 4),
                        opacity: 1,
                      }}
                      exit={{ opacity: 0 }}
                      transition={SPRING}
                      fill="none"
                      stroke="none"
                    />
                    <motion.text
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={SPRING}
                      fontSize={12}
                      fontFamily="system-ui, sans-serif"
                      fontWeight={400}
                      fill="#333"
                      pointerEvents="none"
                    >
                      <textPath
                        href={`#${pathId}`}
                        startOffset="50%"
                        textAnchor="middle"
                      >
                        {node.data.name}
                      </textPath>
                    </motion.text>
                  </>
                )}
                {node.r > 15 && !isContainer && (
                  <motion.text
                    initial={{
                      x: WIDTH / 2,
                      y: HEIGHT / 2,
                      opacity: 0,
                    }}
                    animate={{
                      x: node.x,
                      y: node.y,
                      opacity: 1,
                    }}
                    exit={{ opacity: 0 }}
                    transition={SPRING}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={10}
                    fontFamily="system-ui, sans-serif"
                    fontWeight={isLiteral ? 500 : 400}
                    fill={isLiteral ? "#2a5a8a" : "#333"}
                    pointerEvents="none"
                  >
                    {node.data.name}
                  </motion.text>
                )}
              </motion.g>
            );
          })}
      </AnimatePresence>
      {/* TV-off scanline effect */}
      <AnimatePresence>
        {tvOff && (
          <motion.line
            key="tv-off-line"
            x1={0}
            x2={WIDTH}
            y1={HEIGHT / 2}
            y2={HEIGHT / 2}
            initial={{ opacity: 0, strokeWidth: HEIGHT }}
            animate={{
              opacity: [0, 1, 1, 0],
              strokeWidth: [HEIGHT, 2, 2, 0],
            }}
            transition={{
              duration: 1.2,
              times: [0, 0.3, 0.7, 1],
              ease: "easeInOut",
            }}
            stroke="#999"
          />
        )}
      </AnimatePresence>
    </motion.svg>
  );
}
