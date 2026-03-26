import { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

// ── Types ──────────────────────────────────────────────────────────────────
type Screen = "home" | "spin" | "memory" | "quiz";
type AgeGroup = "4-6" | "7-9" | "10-12";

interface Question {
  q: string;
  options: string[];
  answer: string;
  age: AgeGroup;
}

interface Card {
  id: number;
  emoji: string;
  matched: boolean;
  flipped: boolean;
}

// ── 100 GK Questions ───────────────────────────────────────────────────────
const ALL_QUESTIONS: Question[] = [
  // Ages 4–6 (33 questions)
  {
    q: "What sound does a cow make?",
    options: ["Moo", "Baa", "Woof", "Meow"],
    answer: "Moo",
    age: "4-6",
  },
  {
    q: "How many legs does a dog have?",
    options: ["2", "4", "6", "8"],
    answer: "4",
    age: "4-6",
  },
  {
    q: "What color is the sun?",
    options: ["Blue", "Green", "Yellow", "Red"],
    answer: "Yellow",
    age: "4-6",
  },
  {
    q: "What do bees make?",
    options: ["Milk", "Honey", "Juice", "Sugar"],
    answer: "Honey",
    age: "4-6",
  },
  {
    q: "Which animal has a long neck?",
    options: ["Elephant", "Giraffe", "Lion", "Zebra"],
    answer: "Giraffe",
    age: "4-6",
  },
  {
    q: "What do fish live in?",
    options: ["Trees", "Sand", "Water", "Sky"],
    answer: "Water",
    age: "4-6",
  },
  {
    q: "How many eyes do you have?",
    options: ["1", "2", "3", "4"],
    answer: "2",
    age: "4-6",
  },
  {
    q: "What color is grass?",
    options: ["Blue", "Red", "Green", "Yellow"],
    answer: "Green",
    age: "4-6",
  },
  {
    q: "What do cats say?",
    options: ["Moo", "Woof", "Meow", "Oink"],
    answer: "Meow",
    age: "4-6",
  },
  {
    q: "Which fruit is yellow and curved?",
    options: ["Apple", "Banana", "Grape", "Orange"],
    answer: "Banana",
    age: "4-6",
  },
  {
    q: "How many fingers on one hand?",
    options: ["3", "4", "5", "6"],
    answer: "5",
    age: "4-6",
  },
  {
    q: "What do birds use to fly?",
    options: ["Legs", "Wings", "Fins", "Ears"],
    answer: "Wings",
    age: "4-6",
  },
  {
    q: "What shape is a ball?",
    options: ["Square", "Triangle", "Circle", "Rectangle"],
    answer: "Circle",
    age: "4-6",
  },
  {
    q: "Which animal is the king of the jungle?",
    options: ["Tiger", "Bear", "Lion", "Elephant"],
    answer: "Lion",
    age: "4-6",
  },
  {
    q: "What color is milk?",
    options: ["Blue", "White", "Pink", "Yellow"],
    answer: "White",
    age: "4-6",
  },
  {
    q: "How many days in a week?",
    options: ["5", "6", "7", "8"],
    answer: "7",
    age: "4-6",
  },
  {
    q: "What is lemonade made from?",
    options: ["Oranges", "Lemons", "Apples", "Grapes"],
    answer: "Lemons",
    age: "4-6",
  },
  {
    q: "What do you wear on your feet?",
    options: ["Hat", "Shoes", "Gloves", "Scarf"],
    answer: "Shoes",
    age: "4-6",
  },
  {
    q: "Which animal says 'Oink'?",
    options: ["Dog", "Cat", "Pig", "Duck"],
    answer: "Pig",
    age: "4-6",
  },
  {
    q: "What falls from clouds?",
    options: ["Sand", "Leaves", "Rain", "Snow balls"],
    answer: "Rain",
    age: "4-6",
  },
  {
    q: "How many wheels does a bicycle have?",
    options: ["1", "2", "3", "4"],
    answer: "2",
    age: "4-6",
  },
  {
    q: "What color is a ripe tomato?",
    options: ["Green", "Blue", "Red", "Yellow"],
    answer: "Red",
    age: "4-6",
  },
  {
    q: "Where does a rabbit live?",
    options: ["Ocean", "Burrow", "Tree", "Sky"],
    answer: "Burrow",
    age: "4-6",
  },
  {
    q: "What is frozen water called?",
    options: ["Steam", "Ice", "Mist", "Dew"],
    answer: "Ice",
    age: "4-6",
  },
  {
    q: "Which animal can hop very high?",
    options: ["Turtle", "Snake", "Kangaroo", "Fish"],
    answer: "Kangaroo",
    age: "4-6",
  },
  {
    q: "What do plants need to grow?",
    options: ["Candy", "Sunlight", "Toys", "Music"],
    answer: "Sunlight",
    age: "4-6",
  },
  {
    q: "How many months in a year?",
    options: ["10", "11", "12", "13"],
    answer: "12",
    age: "4-6",
  },
  {
    q: "What is the biggest land animal?",
    options: ["Horse", "Elephant", "Hippo", "Giraffe"],
    answer: "Elephant",
    age: "4-6",
  },
  {
    q: "What color is the sky on a clear day?",
    options: ["Pink", "Green", "Blue", "Orange"],
    answer: "Blue",
    age: "4-6",
  },
  {
    q: "What do you use to draw?",
    options: ["Spoon", "Crayons", "Spade", "Fork"],
    answer: "Crayons",
    age: "4-6",
  },
  {
    q: "Which animal gives us wool?",
    options: ["Cow", "Goat", "Sheep", "Pig"],
    answer: "Sheep",
    age: "4-6",
  },
  {
    q: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    answer: "4",
    age: "4-6",
  },
  {
    q: "Which animal lives in the ocean and has eight arms?",
    options: ["Fish", "Crab", "Octopus", "Dolphin"],
    answer: "Octopus",
    age: "4-6",
  },

  // Ages 7–9 (33 questions)
  {
    q: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
    answer: "Delhi",
    age: "7-9",
  },
  {
    q: "How many continents are on Earth?",
    options: ["5", "6", "7", "8"],
    answer: "7",
    age: "7-9",
  },
  {
    q: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: "Mars",
    age: "7-9",
  },
  {
    q: "What is the largest ocean?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: "Pacific",
    age: "7-9",
  },
  {
    q: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    answer: "6",
    age: "7-9",
  },
  {
    q: "Which is the fastest land animal?",
    options: ["Lion", "Horse", "Cheetah", "Leopard"],
    answer: "Cheetah",
    age: "7-9",
  },
  {
    q: "What gas do plants breathe in?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: "Carbon Dioxide",
    age: "7-9",
  },
  {
    q: "How many zeros are in one thousand?",
    options: ["2", "3", "4", "5"],
    answer: "3",
    age: "7-9",
  },
  {
    q: "What is the national animal of India?",
    options: ["Lion", "Elephant", "Tiger", "Leopard"],
    answer: "Tiger",
    age: "7-9",
  },
  {
    q: "Which is the longest river in the world?",
    options: ["Amazon", "Nile", "Ganges", "Yangtze"],
    answer: "Nile",
    age: "7-9",
  },
  {
    q: "How many planets are in our solar system?",
    options: ["7", "8", "9", "10"],
    answer: "8",
    age: "7-9",
  },
  {
    q: "What does a caterpillar turn into?",
    options: ["Bee", "Dragonfly", "Butterfly", "Moth"],
    answer: "Butterfly",
    age: "7-9",
  },
  {
    q: "Which animal is the largest mammal?",
    options: ["Elephant", "Whale shark", "Blue whale", "Hippo"],
    answer: "Blue whale",
    age: "7-9",
  },
  {
    q: "How many hours are in a day?",
    options: ["20", "22", "24", "26"],
    answer: "24",
    age: "7-9",
  },
  {
    q: "What is the chemical symbol for water?",
    options: ["WA", "H2O", "CO2", "O2"],
    answer: "H2O",
    age: "7-9",
  },
  {
    q: "Which country invented paper?",
    options: ["India", "Egypt", "China", "Rome"],
    answer: "China",
    age: "7-9",
  },
  {
    q: "What is 12 × 12?",
    options: ["124", "144", "132", "148"],
    answer: "144",
    age: "7-9",
  },
  {
    q: "What is the hardest natural substance?",
    options: ["Gold", "Iron", "Diamond", "Quartz"],
    answer: "Diamond",
    age: "7-9",
  },
  {
    q: "What organ pumps blood in the body?",
    options: ["Lungs", "Brain", "Heart", "Kidney"],
    answer: "Heart",
    age: "7-9",
  },
  {
    q: "Which bird cannot fly?",
    options: ["Eagle", "Parrot", "Penguin", "Sparrow"],
    answer: "Penguin",
    age: "7-9",
  },
  {
    q: "How many legs does a spider have?",
    options: ["6", "8", "10", "12"],
    answer: "8",
    age: "7-9",
  },
  {
    q: "What is the capital of France?",
    options: ["Berlin", "Rome", "Madrid", "Paris"],
    answer: "Paris",
    age: "7-9",
  },
  {
    q: "Which sense organ detects smell?",
    options: ["Eyes", "Ears", "Nose", "Tongue"],
    answer: "Nose",
    age: "7-9",
  },
  {
    q: "What is the tallest mountain in the world?",
    options: ["K2", "Kilimanjaro", "Everest", "Alps"],
    answer: "Everest",
    age: "7-9",
  },
  {
    q: "What color do you get mixing blue and yellow?",
    options: ["Purple", "Orange", "Green", "Brown"],
    answer: "Green",
    age: "7-9",
  },
  {
    q: "Which planet is closest to the Sun?",
    options: ["Venus", "Earth", "Mercury", "Mars"],
    answer: "Mercury",
    age: "7-9",
  },
  {
    q: "What is the national bird of India?",
    options: ["Sparrow", "Peacock", "Parrot", "Pigeon"],
    answer: "Peacock",
    age: "7-9",
  },
  {
    q: "How many seconds in a minute?",
    options: ["50", "60", "70", "80"],
    answer: "60",
    age: "7-9",
  },
  {
    q: "What do you call a baby dog?",
    options: ["Kitten", "Cub", "Puppy", "Foal"],
    answer: "Puppy",
    age: "7-9",
  },
  {
    q: "Which fruit is known as the king of fruits?",
    options: ["Apple", "Banana", "Mango", "Grapes"],
    answer: "Mango",
    age: "7-9",
  },
  {
    q: "Where does the sun rise?",
    options: ["West", "North", "South", "East"],
    answer: "East",
    age: "7-9",
  },
  {
    q: "What is the capital of Japan?",
    options: ["Beijing", "Seoul", "Tokyo", "Bangkok"],
    answer: "Tokyo",
    age: "7-9",
  },
  {
    q: "How many sides does a triangle have?",
    options: ["2", "3", "4", "5"],
    answer: "3",
    age: "7-9",
  },

  // Ages 10–12 (34 questions)
  {
    q: "What is the speed of light?",
    options: ["3×10⁶ m/s", "3×10⁸ m/s", "3×10¹⁰ m/s", "3×10⁴ m/s"],
    answer: "3×10⁸ m/s",
    age: "10-12",
  },
  {
    q: "Who wrote 'Romeo and Juliet'?",
    options: [
      "Charles Dickens",
      "William Shakespeare",
      "Mark Twain",
      "Jane Austen",
    ],
    answer: "William Shakespeare",
    age: "10-12",
  },
  {
    q: "What is the largest planet in our solar system?",
    options: ["Saturn", "Uranus", "Neptune", "Jupiter"],
    answer: "Jupiter",
    age: "10-12",
  },
  {
    q: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
    answer: "Mitochondria",
    age: "10-12",
  },
  {
    q: "Which country has the most natural lakes?",
    options: ["Brazil", "Russia", "USA", "Canada"],
    answer: "Canada",
    age: "10-12",
  },
  {
    q: "What is the square root of 144?",
    options: ["11", "12", "13", "14"],
    answer: "12",
    age: "10-12",
  },
  {
    q: "Who discovered gravity?",
    options: ["Einstein", "Newton", "Darwin", "Tesla"],
    answer: "Newton",
    age: "10-12",
  },
  {
    q: "What is the chemical symbol for gold?",
    options: ["Gd", "Go", "Au", "Ag"],
    answer: "Au",
    age: "10-12",
  },
  {
    q: "Which is the smallest country in the world?",
    options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
    answer: "Vatican City",
    age: "10-12",
  },
  {
    q: "What is photosynthesis?",
    options: [
      "Plants breathing",
      "Plants making food from sunlight",
      "Roots absorbing water",
      "Seeds germinating",
    ],
    answer: "Plants making food from sunlight",
    age: "10-12",
  },
  {
    q: "How many bones in the adult human body?",
    options: ["196", "206", "216", "226"],
    answer: "206",
    age: "10-12",
  },
  {
    q: "What is the currency of Japan?",
    options: ["Yuan", "Won", "Yen", "Ringgit"],
    answer: "Yen",
    age: "10-12",
  },
  {
    q: "Who invented the telephone?",
    options: ["Edison", "Tesla", "Bell", "Marconi"],
    answer: "Bell",
    age: "10-12",
  },
  {
    q: "What is the largest desert in the world?",
    options: ["Sahara", "Gobi", "Antarctic", "Arabian"],
    answer: "Antarctic",
    age: "10-12",
  },
  {
    q: "Which element has atomic number 1?",
    options: ["Helium", "Hydrogen", "Carbon", "Oxygen"],
    answer: "Hydrogen",
    age: "10-12",
  },
  {
    q: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
    answer: "Canberra",
    age: "10-12",
  },
  {
    q: "Which war ended in 1945?",
    options: ["World War I", "Cold War", "World War II", "Korean War"],
    answer: "World War II",
    age: "10-12",
  },
  {
    q: "Who painted the Mona Lisa?",
    options: ["Picasso", "Van Gogh", "Da Vinci", "Michelangelo"],
    answer: "Da Vinci",
    age: "10-12",
  },
  {
    q: "What is the nearest star to Earth?",
    options: ["Sirius", "Alpha Centauri", "The Sun", "Polaris"],
    answer: "The Sun",
    age: "10-12",
  },
  {
    q: "What does DNA stand for?",
    options: [
      "Dioxyribose Nucleic Acid",
      "Deoxyribonucleic Acid",
      "Dimethyl Nucleic Agent",
      "Double Nucleotide Array",
    ],
    answer: "Deoxyribonucleic Acid",
    age: "10-12",
  },
  {
    q: "How many chambers are in the human heart?",
    options: ["2", "3", "4", "5"],
    answer: "4",
    age: "10-12",
  },
  {
    q: "What is the capital of Brazil?",
    options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
    answer: "Brasília",
    age: "10-12",
  },
  {
    q: "What is Pi (π) approximately equal to?",
    options: ["3.14", "2.71", "1.61", "4.13"],
    answer: "3.14",
    age: "10-12",
  },
  {
    q: "Which organ filters blood in the body?",
    options: ["Liver", "Heart", "Lungs", "Kidneys"],
    answer: "Kidneys",
    age: "10-12",
  },
  {
    q: "Who was the first person to walk on the moon?",
    options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"],
    answer: "Neil Armstrong",
    age: "10-12",
  },
  {
    q: "What is the longest bone in the human body?",
    options: ["Spine", "Humerus", "Femur", "Tibia"],
    answer: "Femur",
    age: "10-12",
  },
  {
    q: "Which continent is Egypt in?",
    options: ["Asia", "Europe", "Africa", "Middle East"],
    answer: "Africa",
    age: "10-12",
  },
  {
    q: "What is the formula for area of a circle?",
    options: ["2πr", "πr²", "πd", "2πr²"],
    answer: "πr²",
    age: "10-12",
  },
  {
    q: "What causes rainbows?",
    options: ["Wind", "Light through rain", "Clouds", "Reflection off water"],
    answer: "Light through rain",
    age: "10-12",
  },
  {
    q: "Who proposed the Theory of Evolution?",
    options: ["Newton", "Darwin", "Mendel", "Pasteur"],
    answer: "Darwin",
    age: "10-12",
  },
  {
    q: "What is the most spoken language in the world?",
    options: ["English", "Spanish", "Mandarin", "Hindi"],
    answer: "Mandarin",
    age: "10-12",
  },
  {
    q: "What does HTTP stand for?",
    options: [
      "HyperText Transfer Protocol",
      "High Tech Transfer Process",
      "Hyper Transfer Text Program",
      "Host Transfer Technology Protocol",
    ],
    answer: "HyperText Transfer Protocol",
    age: "10-12",
  },
  {
    q: "What is the boiling point of water in Celsius?",
    options: ["90°C", "95°C", "100°C", "110°C"],
    answer: "100°C",
    age: "10-12",
  },
  {
    q: "Which instrument measures earthquakes?",
    options: ["Barometer", "Thermometer", "Seismograph", "Geiger counter"],
    answer: "Seismograph",
    age: "10-12",
  },
];

// ── Memory emoji sets ──────────────────────────────────────────────────────
const EMOJI_SETS = [
  ["🍋", "🍊", "🍓", "🍇", "🍉", "🍍", "🥝", "🍒"],
  ["🦁", "🐘", "🦒", "🐧", "🦊", "🐸", "🦋", "🐙"],
  ["⚽", "🏀", "🎾", "🏓", "🎯", "🎪", "🎨", "🎭"],
  ["🌈", "⭐", "🌙", "☀️", "🌊", "🌸", "🌻", "🔥"],
  ["🚀", "✈️", "🚂", "🚢", "🏎️", "🚁", "🛸", "⛵"],
];

// ── Spin wheel prizes ──────────────────────────────────────────────────────
const SPIN_PRIZES = [
  { label: "Free Lemonade! 🍋", color: "#FFD700", emoji: "🥤" },
  { label: "Bonus Point! ⭐", color: "#FF6B6B", emoji: "⭐" },
  { label: "Mystery Prize! 🎁", color: "#4CAF50", emoji: "🎁" },
  { label: "Try Again! 🔄", color: "#FF9800", emoji: "🔄" },
  { label: "Double Score! 🎯", color: "#9C27B0", emoji: "🎯" },
  { label: "Sticker Pack! 🌟", color: "#00BCD4", emoji: "🌟" },
  { label: "Candy Time! 🍬", color: "#E91E63", emoji: "🍬" },
  { label: "Happy Dance! 💃", color: "#8BC34A", emoji: "💃" },
];

// ── Shuffle utility ────────────────────────────────────────────────────────
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ══════════════════════════════════════════════════════════════════════════
// SPIN WHEEL
// ══════════════════════════════════════════════════════════════════════════
function SpinWheel({ onBack }: { onBack: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<(typeof SPIN_PRIZES)[0] | null>(null);
  const angleRef = useRef(0);
  const animRef = useRef<number>(0);

  const draw = useCallback((angle: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = cx - 10;
    const slice = (2 * Math.PI) / SPIN_PRIZES.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    SPIN_PRIZES.forEach((prize, i) => {
      const start = angle + i * slice;
      const end = start + slice;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = prize.color;
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + slice / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#fff";
      ctx.font = "bold 12px Nunito, sans-serif";
      ctx.shadowColor = "rgba(0,0,0,0.4)";
      ctx.shadowBlur = 4;
      ctx.fillText(prize.label, r - 12, 5);
      ctx.restore();
    });

    // Centre circle
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, 2 * Math.PI);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.strokeStyle = "#FFD700";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.font = "18px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowBlur = 0;
    ctx.fillText("🌀", cx, cy);
  }, []);

  useEffect(() => {
    draw(0);
  }, [draw]);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    const totalRotation = 6 * Math.PI + Math.random() * 2 * Math.PI;
    const duration = 4000;
    const start = performance.now();
    const startAngle = angleRef.current;

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startAngle + totalRotation * eased;
      angleRef.current = current;
      draw(current);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setSpinning(false);
        const slice = (2 * Math.PI) / SPIN_PRIZES.length;
        const normalised =
          ((-current % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        const idx = Math.floor(normalised / slice) % SPIN_PRIZES.length;
        setResult(SPIN_PRIZES[idx]);
      }
    };
    animRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  return (
    <div className="screen fadeIn">
      <h2 className="screen-title">🌀 Spin the Wheel!</h2>
      <p className="spin-subtitle">Spin to win a fun prize! 🎉</p>

      <div className="spin-canvas-wrap">
        <div className="spin-pointer" />
        <canvas
          ref={canvasRef}
          width={300}
          height={300}
          className="spin-canvas"
        />
      </div>

      {result && (
        <div className="spin-result" style={{ background: result.color }}>
          <div className="spin-result-emoji">{result.emoji}</div>
          <div className="spin-result-label">{result.label}</div>
        </div>
      )}

      <button className="primary-btn" onClick={spin} disabled={spinning}>
        {spinning ? "Spinning… 🌀" : "SPIN! 🎯"}
      </button>

      <button className="back-btn" onClick={onBack}>
        ← Back to Games
      </button>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// MEMORY GAME
// ══════════════════════════════════════════════════════════════════════════
function MemoryGame({ onBack }: { onBack: () => void }) {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [lock, setLock] = useState(false);

  const initGame = useCallback(() => {
    const emojiSet = shuffle(EMOJI_SETS)[0];
    const pairs = shuffle([...emojiSet, ...emojiSet]);
    setCards(
      pairs.map((emoji, i) => ({
        id: i,
        emoji,
        matched: false,
        flipped: false,
      })),
    );
    setFlipped([]);
    setMoves(0);
    setWon(false);
    setLock(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    initGame();
  }, [initGame]);

  const handleFlip = (id: number) => {
    if (lock || flipped.includes(id) || cards[id].matched) return;
    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);
    setCards((c) =>
      c.map((card) => (card.id === id ? { ...card, flipped: true } : card)),
    );

    if (newFlipped.length === 2) {
      setLock(true);
      setMoves((m) => m + 1);
      const [a, b] = newFlipped;
      if (cards[a].emoji === cards[b].emoji) {
        setTimeout(() => {
          setCards((c) => {
            const updated = c.map((card) =>
              card.id === a || card.id === b
                ? { ...card, matched: true }
                : card,
            );
            if (updated.every((card) => card.matched)) setWon(true);
            return updated;
          });
          setFlipped([]);
          setLock(false);
        }, 600);
      } else {
        setTimeout(() => {
          setCards((c) =>
            c.map((card) =>
              card.id === a || card.id === b
                ? { ...card, flipped: false }
                : card,
            ),
          );
          setFlipped([]);
          setLock(false);
        }, 1000);
      }
    }
  };

  if (won) {
    return (
      <div className="screen fadeIn">
        <h2 className="screen-title">🧠 Memory Match!</h2>
        <div className="memory-win">
          <div className="memory-win-trophy">🏆</div>
          <div className="memory-win-title">You Won!</div>
          <div className="memory-win-sub">Completed in {moves} moves!</div>
          <button className="memory-win-btn" onClick={initGame}>
            Play Again!
          </button>
        </div>
        <button className="back-btn" onClick={onBack}>
          ← Back to Games
        </button>
      </div>
    );
  }

  return (
    <div className="screen fadeIn">
      <h2 className="screen-title">🧠 Memory Match!</h2>
      <div className="memory-stats">
        <span>Moves: {moves}</span>
        <span>Pairs: {cards.filter((c) => c.matched).length / 2} / 8</span>
      </div>
      <div className="memory-grid">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleFlip(card.id)}
            disabled={lock || card.matched}
            className={
              "memory-card " +
              (card.matched ? "matched " : "") +
              (card.flipped && !card.matched ? "flipped " : "") +
              (!card.flipped && !card.matched ? "hidden-face" : "")
            }
          >
            {card.flipped || card.matched ? card.emoji : "❓"}
          </button>
        ))}
      </div>
      <div className="memory-btns">
        <button className="success-btn" onClick={initGame}>
          🔄 New Game
        </button>
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// QUIZ
// ══════════════════════════════════════════════════════════════════════════
function Quiz({ onBack }: { onBack: () => void }) {
  const [ageGroup, setAgeGroup] = useState<AgeGroup | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);

  const startQuiz = (age: AgeGroup) => {
    const pool = ALL_QUESTIONS.filter((q) => q.age === age);
    const picked = shuffle(pool).slice(0, 10);
    setAgeGroup(age);
    setQuestions(picked);
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  useEffect(() => {
    if (questions.length > 0 && questions[current]) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShuffledOptions(shuffle(questions[current].options));
    }
  }, [current, questions]);

  const handleAnswer = (option: string) => {
    if (selected) return;
    setSelected(option);
    if (option === questions[current].answer) setScore((s) => s + 1);
    setTimeout(() => {
      if (current + 1 >= questions.length) setFinished(true);
      else {
        setCurrent((c) => c + 1);
        setSelected(null);
      }
    }, 1200);
  };

  // Age selector
  if (!ageGroup) {
    return (
      <div className="screen fadeIn">
        <h2 className="screen-title">🧩 Quiz Time!</h2>
        <p className="age-subtitle">Select your age group to begin!</p>
        <div className="age-group-list">
          {(["4-6", "7-9", "10-12"] as AgeGroup[]).map((age) => (
            <button
              key={age}
              className="age-btn"
              style={{
                background:
                  age === "4-6"
                    ? "linear-gradient(135deg, #FF6B6B, #FF8E53)"
                    : age === "7-9"
                      ? "linear-gradient(135deg, #4CAF50, #8BC34A)"
                      : "linear-gradient(135deg, #9C27B0, #673AB7)",
              }}
              onClick={() => startQuiz(age)}
            >
              Ages {age} {age === "4-6" ? "🐣" : age === "7-9" ? "🚀" : "🧠"}
            </button>
          ))}
        </div>
        <button className="back-btn" onClick={onBack}>
          ← Back to Games
        </button>
      </div>
    );
  }

  // Finished screen
  if (finished) {
    const stars = score >= 8 ? "⭐⭐⭐" : score >= 5 ? "⭐⭐" : "⭐";
    const msg =
      score === 10
        ? "Perfect Score! You're a genius! 🤩"
        : score >= 7
          ? "Amazing job! Super smart! 🎉"
          : score >= 5
            ? "Good effort! Keep learning! 💪"
            : "Keep practising, you'll do great! 🌱";
    return (
      <div className="quiz-finish fadeIn">
        <div className="quiz-finish-trophy">
          {score >= 8 ? "🏆" : score >= 5 ? "🥈" : "🌟"}
        </div>
        <h2 className="quiz-finish-title">Quiz Complete!</h2>
        <div className="quiz-finish-stars">{stars}</div>
        <div className="quiz-finish-score">
          {score} / {questions.length} Correct!
        </div>
        <p className="quiz-finish-msg">{msg}</p>
        <div className="quiz-finish-btns">
          <button className="success-btn" onClick={() => startQuiz(ageGroup!)}>
            🔄 Play Again
          </button>
          <button className="purple-btn" onClick={() => setAgeGroup(null)}>
            Change Age
          </button>
          <button className="back-btn" onClick={onBack}>
            ← Back
          </button>
        </div>
      </div>
    );
  }

  // Active question
  const q = questions[current];
  const progressPct = (current / questions.length) * 100;

  return (
    <div className="quiz-body fadeIn">
      <div className="quiz-header">
        <span>
          Question {current + 1} / {questions.length}
        </span>
        <span>Score: {score}</span>
      </div>
      <div className="quiz-progress-bar">
        <div
          className="quiz-progress-fill"
          style={{ width: `${progressPct}%` }}
        />
      </div>
      <div className="quiz-question-box">
        <p className="quiz-question-text">{q.q}</p>
      </div>
      <div className="quiz-options">
        {shuffledOptions.map((option) => {
          let cls = "quiz-option";
          if (selected === option)
            cls += option === q.answer ? " correct" : " wrong";
          else if (selected && option === q.answer) cls += " reveal";
          return (
            <button
              key={option}
              className={cls}
              onClick={() => handleAnswer(option)}
              disabled={!!selected}
            >
              {option}
            </button>
          );
        })}
      </div>
      <button
        className="back-btn"
        style={{ textAlign: "center" }}
        onClick={onBack}
      >
        ← Back to Games
      </button>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState<Screen>("home");

  const GAMES = [
    {
      id: "spin" as Screen,
      title: "Spin the Wheel",
      emoji: "🌀",
      desc: "Spin for amazing prizes!",
      bg: "linear-gradient(135deg, #FF6B6B, #FF8E53)",
    },
    {
      id: "memory" as Screen,
      title: "Memory Match",
      emoji: "🧠",
      desc: "Find the matching pairs!",
      bg: "linear-gradient(135deg, #4CAF50, #8BC34A)",
    },
    {
      id: "quiz" as Screen,
      title: "GK Quiz",
      emoji: "🧩",
      desc: "Test your knowledge!",
      bg: "linear-gradient(135deg, #9C27B0, #673AB7)",
    },
  ];

  return (
    <div className="app">
      {/* Header */}
      <div className="header">
        <span className="header-lemon float">🍋</span>
        <h1 className="header-title1">Avi Ram's</h1>
        <h1 className="header-title2">Lemonade Stand 🥤</h1>
        <p className="header-sub">Fun Games for Kids! 🎉</p>
      </div>

      {/* Main card */}
      <div className="card">
        {screen === "home" && (
          <div className="home fadeIn">
            <h2 className="home-title">Choose a Game! 🎮</h2>

            {GAMES.map((game) => (
              <button
                key={game.id}
                className="game-btn"
                style={{ background: game.bg }}
                onClick={() => setScreen(game.id)}
              >
                <span className="game-btn-emoji wiggle">{game.emoji}</span>
                <div>
                  <div className="game-btn-name">{game.title}</div>
                  <div className="game-btn-desc">{game.desc}</div>
                </div>
              </button>
            ))}

            <div className="home-banner">
              <p>🌟 My kid's first stall — come and make it special! 🌟</p>
              <p>Today @ 5:00 PM • Villa 285</p>
            </div>
          </div>
        )}

        {screen === "spin" && <SpinWheel onBack={() => setScreen("home")} />}
        {screen === "memory" && <MemoryGame onBack={() => setScreen("home")} />}
        {screen === "quiz" && <Quiz onBack={() => setScreen("home")} />}
      </div>

      {/* Footer */}
      <p className="footer">Made with 🍋 love for Avi Ram</p>
    </div>
  );
}
