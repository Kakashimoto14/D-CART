import { splitProductName } from "../../utils/productText.js";

// [pack, shade, label, ink]
const PALETTES = {
  "Rice & Grains": [["#e9dcc0", "#cdbb93", "#1f6b3a", "#fff"], ["#efe5cf", "#d3c39d", "#b3261e", "#fff"], ["#e6d9bd", "#c7b48b", "#1c4d8c", "#fff"]],
  "Snacks / Chichirya": [["#f25c1f", "#c74612", "#ffe14d", "#7a1f00"], ["#7a3fa8", "#5e2c86", "#ffe9a8", "#3f1663"], ["#0f8a5f", "#0a6847", "#ffe14d", "#07402c"], ["#d92c3a", "#ae1d2a", "#fff", "#8a0f1b"]],
  "Canned Goods": [["#d92c3a", "#ae1d2a", "#fff", "#8a0f1b"], ["#1c5fa8", "#154a85", "#ffd23f", "#0d2f57"], ["#0f7a52", "#0a5d3e", "#fff", "#07402c"]],
  "Noodles & Instant Food": [["#ffc21f", "#dba200", "#d92c3a", "#fff"], ["#f0601f", "#c94b12", "#fff3c4", "#7a1f00"], ["#d92c3a", "#ae1d2a", "#ffd23f", "#6d0b14"]],
  "Condiments & Sauces": [["#4a2418", "#331710", "#ffd23f", "#331710"], ["#8c1c1c", "#6b1212", "#fff", "#6b1212"], ["#c98a2b", "#a66f1c", "#fff", "#4a2c05"]],
  "Seasonings & Cooking Ingredients": [["#f3a712", "#cc8900", "#7a1f00", "#fff"], ["#2f7d32", "#225f25", "#fff", "#174019"], ["#b5452c", "#91341f", "#ffe9c9", "#5c1c0e"]],
  Beverages: [["#2f8fd8", "#2374b3", "#fff", "#0f3f66"], ["#e8542f", "#bd3f1e", "#fff", "#7a1f00"], ["#2d8f4e", "#21713c", "#fff3c4", "#12401f"]],
  "Alcoholic Beverages": [["#6b3f16", "#4f2d0e", "#f4e3bd", "#4f2d0e"], ["#24523a", "#183b29", "#f4e3bd", "#183b29"]],
  "Personal Care": [["#1f9e94", "#167a72", "#fff", "#0c4b46"], ["#3c6fd1", "#2c57ab", "#fff", "#173268"], ["#e4577f", "#bf3f64", "#fff", "#7a1d3a"]],
  "Laundry & Cleaning": [["#1467c4", "#0e4f99", "#ffd23f", "#0a3566"], ["#ef6a1a", "#c55210", "#fff", "#7a2c00"], ["#18a06a", "#117d52", "#fff", "#0a4a30"]],
  "Household Essentials": [["#5b6b7b", "#465361", "#fff", "#25303a"], ["#3a7ca5", "#2c6386", "#fff", "#17394f"], ["#c2632e", "#9d4d21", "#fff", "#5a2809"]],
  "Candies & Sweets": [["#e23b6d", "#b92a55", "#ffe14d", "#7a0f33"], ["#6a3a20", "#4e2914", "#ffd23f", "#3a1c0b"], ["#1b9bd1", "#137bab", "#fff", "#0b4766"]],
  "Baby & Kids": [["#6cc0e5", "#4fa3c9", "#fff", "#14506b"], ["#f49ab0", "#d97c94", "#fff", "#7a2440"]]
};
const DEFAULT_PALETTES = [["#ff6b4a", "#d2502f", "#fff", "#7a2412"], ["#2c5f8a", "#204a6d", "#fff", "#14324b"]];

const hash = (text) => {
  let value = 7;
  for (const char of text) value = (value * 31 + char.charCodeAt(0)) >>> 0;
  return value;
};

const getShape = ({ name = "", unit = "" }) => {
  const kind = unit.toLowerCase();
  const text = name.toLowerCase();
  if (/\bbar\b|soap|mentos|toothbrush/.test(text)) return "bar";
  if (kind === "pack" && /\dkg\b/.test(text)) return "bag";
  if (["sack", "kilo", "can", "bottle", "cup", "box", "case", "tube", "tub", "sachet"].includes(kind)) return kind;
  if (kind === "roll") return "box";
  return "pack";
};

// Where the printed label sits in each shape: [centre x, centre y, width, height].
const LABELS = {
  pack: [100, 98, 104, 74],
  sachet: [100, 100, 76, 70],
  bag: [100, 114, 92, 68],
  sack: [100, 112, 104, 74],
  kilo: [100, 150, 104, 40],
  can: [100, 108, 100, 64],
  bottle: [100, 126, 72, 58],
  cup: [100, 114, 82, 58],
  box: [92, 112, 104, 66],
  case: [100, 140, 124, 48],
  tube: [100, 92, 60, 78],
  tub: [100, 130, 108, 46],
  bar: [100, 106, 128, 48]
};

const zigzag = (left, right, y, direction) => {
  const steps = 10;
  const width = (right - left) / steps;
  let path = "";
  for (let index = 0; index < steps; index += 1) {
    path += `l${(width / 2) * direction} -4l${(width / 2) * direction} 4`;
  }
  return path;
};

function Shape({ shape, pack, shade, label }) {
  switch (shape) {
    case "sachet":
      return (
        <>
          <path d={`M54 34${zigzag(54, 146, 34, 1)}V170${zigzag(54, 146, 170, -1)}Z`} fill={pack} />
          <path d="M54 34h92v12H54zM54 158h92v12H54z" fill={shade} />
          <path d="M132 46h14v112h-14z" fill={shade} opacity=".5" />
        </>
      );
    case "bag":
      return (
        <>
          <path d="M50 40h100l6 132H44Z" fill={pack} />
          <path d="M50 40h100l1 20H49Z" fill={shade} />
          <path d="M136 60h15l5 112h-18Z" fill={shade} opacity=".55" />
        </>
      );
    case "sack":
      return (
        <>
          <path d="M44 28q56 8 112 0q-6 12 2 26q8 60-2 118q-56 8-112 0q-10-58-2-118q8-14 2-26Z" fill={pack} />
          <path d="M46 44q54 7 108 0" fill="none" stroke={shade} strokeWidth="4" strokeDasharray="7 5" />
          <path d="M142 56q12 58 0 118l14-2q10-58 2-118Z" fill={shade} opacity=".6" />
        </>
      );
    case "kilo":
      return (
        <>
          <path d="M46 116q8-52 54-62q46 10 54 62Z" fill="#fffdf6" />
          <path d="M66 98l9 3M86 78l9-3M108 72l8 5M124 94l9-4M94 100l10 2M112 104l9 3M80 110l8-3" stroke="#d9cda9" strokeWidth="4" strokeLinecap="round" />
          <path d="M36 112h128l-10 64H46Z" fill={pack} />
          <path d="M36 112h128l-2 11H38Z" fill={shade} />
        </>
      );
    case "can":
      return (
        <>
          <path d="M44 56v108q56 18 112 0V56Z" fill={pack} />
          <path d="M134 56v114q14-2 22-6V56Z" fill={shade} opacity=".7" />
          <ellipse cx="100" cy="56" rx="56" ry="13" fill="#cfd6dc" />
          <ellipse cx="100" cy="56" rx="46" ry="9" fill="#e9edf0" />
          <path d="M94 53h16v5H94z" fill="#aab4bd" />
          <path d="M44 158v8q56 18 112 0v-8q-56 18-112 0Z" fill="#b7c0c8" />
        </>
      );
    case "bottle":
      return (
        <>
          <path d="M86 40h28v18q0 10 14 20q12 9 12 24v72q-40 6-80 0v-72q0-15 12-24q14-10 14-20Z" fill={pack} />
          <path d="M126 77q14 10 14 25v72l-14 2Z" fill={shade} opacity=".7" />
          <path d="M83 24h34v18H83z" fill={label === "#fff" ? shade : label} />
        </>
      );
    case "cup":
      return (
        <>
          <path d="M46 58h108l-14 116H60Z" fill={pack} />
          <path d="M136 58h18l-14 116h-14Z" fill={shade} opacity=".6" />
          <path d="M40 46h120v14H40z" fill="#e9edf0" />
        </>
      );
    case "box":
      return (
        <>
          <path d="M34 56h116v116H34z" fill={pack} />
          <path d="M34 56l18-20h116l-18 20Z" fill={label} opacity=".85" />
          <path d="M150 56l18-20v114l-18 22Z" fill={shade} />
        </>
      );
    case "case":
      return (
        <>
          {[44, 72, 100, 128, 156].map((x) => (
            <g key={x}>
              <path d={`M${x - 6} 56h12v24q7 6 7 16v20h-26v-20q0-10 7-16Z`} fill={shade} />
              <path d={`M${x - 8} 46h16v12h-16z`} fill="#ffd23f" />
            </g>
          ))}
          <path d="M24 104h152v68H24z" fill={pack} />
        </>
      );
    case "tube":
      return (
        <>
          <path d="M58 26h84l-10 126H68Z" fill={pack} />
          <path d="M58 26h84l-1 12H59Z" fill={shade} />
          <path d="M72 152h56v24H72z" fill={shade} />
        </>
      );
    case "tub":
      return (
        <>
          <path d="M40 94h120l-8 74q-52 10-104 0Z" fill={pack} />
          <path d="M34 80h132v18H34z" fill={shade} />
        </>
      );
    case "bar":
      return (
        <>
          <path d="M22 70l10 6 0-6h136v6l10-6v72l-10-6v6H32v-6l-10 6Z" fill={pack} />
          <path d="M32 128h136v14H32z" fill={shade} opacity=".7" />
        </>
      );
    default:
      return (
        <>
          <path d={`M38 30${zigzag(38, 162, 30, 1)}q-9 70 0 142${zigzag(38, 162, 172, -1)}q9-72 0-142Z`} fill={pack} />
          <path d="M38 30h124l-1 13H39zM39 159h122l1 13H38z" fill={shade} />
          <path d="M146 43h15q-7 58 0 116h-15q-6-58 0-116Z" fill={shade} opacity=".5" />
        </>
      );
  }
}

const wrapTitle = (title, maxLines) => {
  // Long hyphenated words may break after the hyphen.
  const words = title.toUpperCase().replace(/(\S{3,}-)(\S{5,})/g, "$1 $2").split(" ");
  let best = [title.toUpperCase()];
  let bestWidth = Infinity;

  // Few words, so try every line length and keep the most compact wrap.
  for (let limit = 4; limit <= 24; limit += 1) {
    const lines = [];
    for (const word of words) {
      const last = lines.length - 1;
      if (last >= 0 && `${lines[last]} ${word}`.length <= limit) lines[last] += ` ${word}`;
      else lines.push(word);
    }
    const width = Math.max(...lines.map((line) => line.length));
    if (lines.length <= maxLines && width < bestWidth) {
      best = lines;
      bestWidth = width;
    }
  }

  return best;
};

/** Draws a pack for a product that has no photo, so every item on the shelf looks different. */
export function ProductArt({ product, className = "" }) {
  const shape = getShape(product);
  const palettes = PALETTES[product.category?.name] || DEFAULT_PALETTES;
  const [pack, shade, label, ink] = palettes[hash(product.name) % palettes.length];
  const [x, y, width, height] = LABELS[shape];
  const { title, size } = splitProductName(product.name);
  const lines = wrapTitle(title, height > 60 ? 3 : 2);
  const longest = Math.max(...lines.map((line) => line.length));
  const sizeRoom = size ? 13 : 0;
  const fontSize = Math.min(27, (width - 10) / (longest * 0.53), (height - 8 - sizeRoom) / (lines.length * 0.96));
  const lineHeight = fontSize * 0.96;
  const firstLine = y - (lines.length * lineHeight + sizeRoom) / 2 + fontSize * 0.8;

  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <ellipse cx="100" cy="176" rx="66" ry="7" fill="#0d1b2a" opacity=".16" />
      <Shape shape={shape} pack={pack} shade={shade} label={label} />
      <rect x={x - width / 2} y={y - height / 2} width={width} height={height} rx="3" fill={label} />
      <g fill={ink} textAnchor="middle" fontFamily="Archivo, sans-serif" style={{ fontStretch: "68%" }}>
        {lines.map((line, index) => (
          <text key={line + index} x={x} y={firstLine + index * lineHeight} fontSize={fontSize} fontWeight="850">
            {line}
          </text>
        ))}
        {size ? (
          <text x={x} y={y + height / 2 - 5} fontSize="11" fontWeight="700">
            {size}
          </text>
        ) : null}
      </g>
    </svg>
  );
}
