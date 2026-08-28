// src/data/questionBank.js
// 100 Comprehensive Questions for Measurement: Length in cm & m across 10 Themed Worlds (Grade 2 Math)

export const DISTRICTS = [
  { id: 0, name: 'Ruler Valley',       icon: '📏', boss: { name: 'Ruler King',       emoji: '📏', reward: 'Ruler Master Badge 📏' } },
  { id: 1, name: 'Garden Path',        icon: '🌿', boss: { name: 'Flora Guardian',   emoji: '🌿', reward: 'Garden Explorer Badge 🌿' } },
  { id: 2, name: 'Crayon Kingdom',     icon: '🖍️', boss: { name: 'Color Chief',      emoji: '🖍️', reward: 'Comparison Star Badge 🖍️' } },
  { id: 3, name: 'Ribbon River',       icon: '🎀', boss: { name: 'Ribbon Weaver',    emoji: '🎀', reward: 'Sorter Champion Badge 🎀' } },
  { id: 4, name: 'Animal Trail',       icon: '🐛', boss: { name: 'Trail Guide',      emoji: '🐛', reward: 'Length Detective Badge 🐛' } },
  { id: 5, name: 'Metre Mountain',     icon: '⛰️', boss: { name: 'Mountain Ranger',  emoji: '⛰️', reward: 'Metre Pioneer Badge ⛰️' } },
  { id: 6, name: 'Market Lane',        icon: '🏪', boss: { name: 'Shop Keeper',      emoji: '🏪', reward: 'Unit Selector Badge 🏪' } },
  { id: 7, name: 'Adventure Park',     icon: '🎢', boss: { name: 'Ride Captain',     emoji: '🎢', reward: 'Metre Converter Badge 🎢' } },
  { id: 8, name: 'Racing Track',       icon: '🏃', boss: { name: 'Speed Master',     emoji: '🏃', reward: 'Bar Model Pro Badge 🏃' } },
  { id: 9, name: 'Measurement Palace', icon: '🏰', boss: { name: 'Grand Master',     emoji: '👑', reward: 'Grand Measuring Master 👑' } },
];

const RAW_QUESTIONS = [
  // ── WORLD 0: RULER VALLEY (Reading cm on a ruler) ───────────────────────────
  {
    id: 1, districtId: 0, category: 'RULER READING', visual: 'ruler',
    questionText: "Emma places her pencil on the ruler starting at 0 cm. The tip reaches 12 cm. How long is the pencil?",
    options: ['12 cm', '10 cm', '15 cm', '14 cm'],
    correctAnswer: '12 cm',
    explanation: "Because the pencil starts at 0 and ends at 12, its length is exactly 12 cm.",
    hint1: "Look at the number at the tip of the pencil.",
    hint2: "The tip touches the mark for 12 cm.",
    visualData: { length: 12, max: 20, emoji: '✏️', name: 'Pencil' }
  },
  {
    id: 2, districtId: 0, category: 'RULER READING', visual: 'ruler',
    questionText: "Where should you always place the start of an object when measuring with a ruler?",
    options: ['At the 0 cm mark', 'At the 1 cm mark', 'At the 10 cm mark', 'Anywhere on the ruler'],
    correctAnswer: 'At the 0 cm mark',
    explanation: "Always align the start of the object with 0 cm so the end number gives the correct length.",
    hint1: "Think about the very beginning mark on the ruler.",
    hint2: "Start counting from zero!",
    visualData: { length: 0, max: 20, emoji: '📏', name: 'Zero Mark' }
  },
  {
    id: 3, districtId: 0, category: 'RULER READING', visual: 'ruler',
    questionText: "Oliver measures an eraser starting at 0 cm. It ends at 5 cm. What is its length?",
    options: ['5 cm', '4 cm', '6 cm', '10 cm'],
    correctAnswer: '5 cm',
    explanation: "From 0 cm to 5 cm is 5 centimetres in length.",
    hint1: "The eraser spans from 0 to 5 on the ruler.",
    hint2: "5 minus 0 equals 5 cm.",
    visualData: { length: 5, max: 15, emoji: '🧼', name: 'Eraser' }
  },
  {
    id: 4, districtId: 0, category: 'RULER READING', visual: 'ruler',
    questionText: "A paintbrush starts at 0 cm and reaches 18 cm on the ruler. How long is the brush?",
    options: ['18 cm', '16 cm', '20 cm', '8 cm'],
    correctAnswer: '18 cm',
    explanation: "The brush ends at 18 cm, so its length is 18 cm.",
    hint1: "Check the number mark where the bristles end.",
    hint2: "It points directly at 18 cm.",
    visualData: { length: 18, max: 25, emoji: '🖌️', name: 'Paintbrush' }
  },
  {
    id: 5, districtId: 0, category: 'RULER READING', visual: 'ruler',
    questionText: "A pair of craft scissors starts at 0 cm and reaches 14 cm. What is its length?",
    options: ['14 cm', '12 cm', '15 cm', '16 cm'],
    correctAnswer: '14 cm',
    explanation: "Starting at 0 and ending at 14 means the scissors measure 14 cm.",
    hint1: "Read the number at the tip of the scissors.",
    hint2: "The scissors line up with 14 cm.",
    visualData: { length: 14, max: 20, emoji: '✂️', name: 'Scissors' }
  },
  {
    id: 6, districtId: 0, category: 'RULER READING', visual: 'ruler',
    questionText: "A paperclip starts at 0 cm and ends at 3 cm. How long is the paperclip?",
    options: ['3 cm', '2 cm', '4 cm', '5 cm'],
    correctAnswer: '3 cm',
    explanation: "The paperclip measures 3 cm from zero.",
    hint1: "Look at the small number near the start of the ruler.",
    hint2: "The paperclip ends at 3 cm.",
    visualData: { length: 3, max: 10, emoji: '📎', name: 'Paperclip' }
  },
  {
    id: 7, districtId: 0, category: 'RULER READING', visual: 'ruler',
    questionText: "A crayon begins at 0 cm and reaches 9 cm. What is the length of the crayon?",
    options: ['9 cm', '8 cm', '10 cm', '7 cm'],
    correctAnswer: '9 cm',
    explanation: "0 to 9 cm gives a length of 9 cm.",
    hint1: "Find where the pointed tip ends.",
    hint2: "It ends right on the 9 cm line.",
    visualData: { length: 9, max: 15, emoji: '🖍️', name: 'Crayon' }
  },
  {
    id: 8, districtId: 0, category: 'RULER READING', visual: 'ruler',
    questionText: "Jack measures a wooden block from 0 cm to 8 cm. How long is the block?",
    options: ['8 cm', '7 cm', '9 cm', '12 cm'],
    correctAnswer: '8 cm',
    explanation: "The wooden block spans 8 cm on the ruler.",
    hint1: "The right edge of the block is at 8.",
    hint2: "Length is 8 cm.",
    visualData: { length: 8, max: 15, emoji: '🪵', name: 'Block' }
  },
  {
    id: 9, districtId: 0, category: 'RULER READING', visual: 'ruler',
    questionText: "Lily has a ribbon that extends from 0 cm to 22 cm. How long is her ribbon?",
    options: ['22 cm', '20 cm', '24 cm', '25 cm'],
    correctAnswer: '22 cm',
    explanation: "The ribbon ends at the 22 cm mark.",
    hint1: "Check the mark at the end of the ribbon.",
    hint2: "It reaches 22 cm.",
    visualData: { length: 22, max: 30, emoji: '🎀', name: 'Ribbon' }
  },
  {
    id: 10, districtId: 0, category: 'RULER READING', visual: 'ruler',
    questionText: "What does 'cm' stand for in measurement?",
    options: ['Centimetre', 'Centre mark', 'Count metre', 'Cent minute'],
    correctAnswer: 'Centimetre',
    explanation: "'cm' is the standard abbreviation for centimetre.",
    hint1: "'Centi' means one hundredth.",
    hint2: "Centimetre is used for measuring small lengths.",
    visualData: { length: 10, max: 10, emoji: '📏', name: 'Centimetre' }
  },

  // ── WORLD 1: GARDEN PATH (Measuring natural items in cm) ────────────────────
  {
    id: 11, districtId: 1, category: 'NATURE MEASURE', visual: 'length_bars',
    questionText: "A green garden leaf is 7 cm long. An oak leaf is 11 cm long. How much longer is the oak leaf?",
    options: ['4 cm', '3 cm', '5 cm', '18 cm'],
    correctAnswer: '4 cm',
    explanation: "11 cm − 7 cm = 4 cm. The oak leaf is 4 cm longer.",
    hint1: "Subtract the smaller length from the bigger length.",
    hint2: "11 − 7 = 4 cm.",
    visualData: { items: [{ label: 'Green Leaf', len: 7, color: '#4ade80' }, { label: 'Oak Leaf', len: 11, color: '#f59e0b' }] }
  },
  {
    id: 12, districtId: 1, category: 'NATURE MEASURE', visual: 'length_bars',
    questionText: "A friendly earthworm measures 8 cm. A caterpillar measures 5 cm. What is their combined length?",
    options: ['13 cm', '12 cm', '14 cm', '3 cm'],
    correctAnswer: '13 cm',
    explanation: "8 cm + 5 cm = 13 cm altogether.",
    hint1: "Add both lengths together.",
    hint2: "8 + 5 = 13 cm.",
    visualData: { items: [{ label: 'Earthworm', len: 8, color: '#ec4899' }, { label: 'Caterpillar', len: 5, color: '#84cc16' }] }
  },
  {
    id: 13, districtId: 1, category: 'NATURE MEASURE', visual: 'length_bars',
    questionText: "Oliver finds a twig that is 16 cm long. He snaps off 6 cm. How long is the twig now?",
    options: ['10 cm', '12 cm', '9 cm', '22 cm'],
    correctAnswer: '10 cm',
    explanation: "16 cm − 6 cm = 10 cm remaining.",
    hint1: "Start with 16 cm and subtract 6 cm.",
    hint2: "16 − 6 = 10 cm.",
    visualData: { items: [{ label: 'Original Twig', len: 16, color: '#d97706' }, { label: 'Snapped Off', len: 6, color: '#ef4444' }] }
  },
  {
    id: 14, districtId: 1, category: 'NATURE MEASURE', visual: 'length_bars',
    questionText: "A sunflower stem grew 15 cm in May and 10 cm in June. How tall did it grow in total?",
    options: ['25 cm', '20 cm', '30 cm', '5 cm'],
    correctAnswer: '25 cm',
    explanation: "15 cm + 10 cm = 25 cm total growth.",
    hint1: "Add May's growth and June's growth.",
    hint2: "15 + 10 = 25 cm.",
    visualData: { items: [{ label: 'May Growth', len: 15, color: '#eab308' }, { label: 'June Growth', len: 10, color: '#22c55e' }] }
  },
  {
    id: 15, districtId: 1, category: 'NATURE MEASURE', visual: 'length_bars',
    questionText: "A pinecone is 9 cm long. A second pinecone is 6 cm long. How much shorter is the second pinecone?",
    options: ['3 cm', '2 cm', '4 cm', '15 cm'],
    correctAnswer: '3 cm',
    explanation: "9 cm − 6 cm = 3 cm difference.",
    hint1: "Find the difference between 9 and 6.",
    hint2: "9 − 6 = 3 cm.",
    visualData: { items: [{ label: 'Pinecone A', len: 9, color: '#a16207' }, { label: 'Pinecone B', len: 6, color: '#ca8a04' }] }
  },
  {
    id: 16, districtId: 1, category: 'NATURE MEASURE', visual: 'ruler',
    questionText: "Emma measures a garden flower petal on a ruler. It starts at 0 and ends at 4 cm. How long is it?",
    options: ['4 cm', '3 cm', '5 cm', '6 cm'],
    correctAnswer: '4 cm',
    explanation: "The petal is 4 cm long.",
    hint1: "Look at the end of the petal at 4 cm.",
    hint2: "Length is 4 cm.",
    visualData: { length: 4, max: 10, emoji: '🌸', name: 'Petal' }
  },
  {
    id: 17, districtId: 1, category: 'NATURE MEASURE', visual: 'length_bars',
    questionText: "A ladybird walks 12 cm across a bench, then another 8 cm. How far did the ladybird walk?",
    options: ['20 cm', '18 cm', '22 cm', '4 cm'],
    correctAnswer: '20 cm',
    explanation: "12 cm + 8 cm = 20 cm total distance.",
    hint1: "Combine 12 cm and 8 cm.",
    hint2: "12 + 8 = 20 cm.",
    visualData: { items: [{ label: 'First walk', len: 12, color: '#dc2626' }, { label: 'Second walk', len: 8, color: '#ef4444' }] }
  },
  {
    id: 18, districtId: 1, category: 'NATURE MEASURE', visual: 'length_bars',
    questionText: "A green bean pod is 14 cm long. A pea pod is 8 cm long. How much longer is the green bean pod?",
    options: ['6 cm', '5 cm', '7 cm', '22 cm'],
    correctAnswer: '6 cm',
    explanation: "14 cm − 8 cm = 6 cm longer.",
    hint1: "Subtract 8 from 14.",
    hint2: "14 − 8 = 6 cm.",
    visualData: { items: [{ label: 'Green Bean', len: 14, color: '#16a34a' }, { label: 'Pea Pod', len: 8, color: '#86efac' }] }
  },
  {
    id: 19, districtId: 1, category: 'NATURE MEASURE', visual: 'length_bars',
    questionText: "Three baby snails line up: 2 cm, 3 cm, and 4 cm. What is their total combined length?",
    options: ['9 cm', '8 cm', '10 cm', '7 cm'],
    correctAnswer: '9 cm',
    explanation: "2 cm + 3 cm + 4 cm = 9 cm in total.",
    hint1: "Add all three numbers: 2 + 3 + 4.",
    hint2: "2 + 3 = 5, and 5 + 4 = 9 cm.",
    visualData: { items: [{ label: 'Snail 1', len: 2, color: '#f97316' }, { label: 'Snail 2', len: 3, color: '#fb923c' }, { label: 'Snail 3', len: 4, color: '#fdba74' }] }
  },
  {
    id: 20, districtId: 1, category: 'NATURE MEASURE', visual: 'ruler',
    questionText: "A small feather measures from 0 cm to 11 cm on the ruler. What is its length?",
    options: ['11 cm', '10 cm', '12 cm', '1 cm'],
    correctAnswer: '11 cm',
    explanation: "From 0 to 11 cm is 11 cm.",
    hint1: "Look at the tip of the feather.",
    hint2: "It ends at 11 cm.",
    visualData: { length: 11, max: 15, emoji: '🪶', name: 'Feather' }
  },

  // ── WORLD 2: CRAYON KINGDOM (Comparing lengths: longer / shorter) ───────────
  {
    id: 21, districtId: 2, category: 'COMPARE LENGTH', visual: 'length_bars',
    questionText: "Red Crayon is 10 cm. Blue Crayon is 14 cm. Which crayon is longer?",
    options: ['Blue Crayon', 'Red Crayon', 'Both are equal', 'Cannot tell'],
    correctAnswer: 'Blue Crayon',
    explanation: "14 cm is greater than 10 cm, so Blue Crayon is longer.",
    hint1: "14 cm is bigger than 10 cm.",
    hint2: "Blue Crayon has the larger number.",
    visualData: { items: [{ label: 'Red Crayon (10 cm)', len: 10, color: '#ef4444' }, { label: 'Blue Crayon (14 cm)', len: 14, color: '#3b82f6' }] }
  },
  {
    id: 22, districtId: 2, category: 'COMPARE LENGTH', visual: 'length_bars',
    questionText: "Yellow Marker is 12 cm. Purple Marker is 8 cm. Which marker is shorter?",
    options: ['Purple Marker', 'Yellow Marker', 'Both are equal', 'Cannot tell'],
    correctAnswer: 'Purple Marker',
    explanation: "8 cm is less than 12 cm, so Purple Marker is shorter.",
    hint1: "Look for the smaller number.",
    hint2: "8 cm is smaller than 12 cm.",
    visualData: { items: [{ label: 'Yellow Marker (12 cm)', len: 12, color: '#eab308' }, { label: 'Purple Marker (8 cm)', len: 8, color: '#a855f7' }] }
  },
  {
    id: 23, districtId: 2, category: 'COMPARE LENGTH', visual: 'length_bars',
    questionText: "Crayon A is 6 cm. Crayon B is 15 cm. By how many centimetres is Crayon B longer?",
    options: ['9 cm', '8 cm', '10 cm', '21 cm'],
    correctAnswer: '9 cm',
    explanation: "15 cm − 6 cm = 9 cm.",
    hint1: "Subtract 6 from 15.",
    hint2: "15 − 6 = 9 cm.",
    visualData: { items: [{ label: 'Crayon A (6 cm)', len: 6, color: '#ec4899' }, { label: 'Crayon B (15 cm)', len: 15, color: '#06b6d4' }] }
  },
  {
    id: 24, districtId: 2, category: 'COMPARE LENGTH', visual: 'length_bars',
    questionText: "Emma's pen is 13 cm. Oliver's pen is 13 cm. How do their lengths compare?",
    options: ['They are equal in length', 'Emma\'s pen is longer', 'Oliver\'s pen is longer', 'Emma\'s pen is shorter'],
    correctAnswer: 'They are equal in length',
    explanation: "Both pens are 13 cm, so they are equal in length.",
    hint1: "Both numbers are 13 cm.",
    hint2: "13 cm = 13 cm.",
    visualData: { items: [{ label: 'Emma\'s pen (13 cm)', len: 13, color: '#8b5cf6' }, { label: 'Oliver\'s pen (13 cm)', len: 13, color: '#10b981' }] }
  },
  {
    id: 25, districtId: 2, category: 'COMPARE LENGTH', visual: 'length_bars',
    questionText: "Chalk stick X is 7 cm. Chalk stick Y is 12 cm. How much shorter is X than Y?",
    options: ['5 cm', '4 cm', '6 cm', '19 cm'],
    correctAnswer: '5 cm',
    explanation: "12 cm − 7 cm = 5 cm.",
    hint1: "Find the difference between 12 and 7.",
    hint2: "12 − 7 = 5 cm.",
    visualData: { items: [{ label: 'Chalk X (7 cm)', len: 7, color: '#f43f5e' }, { label: 'Chalk Y (12 cm)', len: 12, color: '#0ea5e9' }] }
  },
  {
    id: 26, districtId: 2, category: 'COMPARE LENGTH', visual: 'length_bars',
    questionText: "Which statement is TRUE about a 9 cm crayon and a 16 cm marker?",
    options: ['The marker is 7 cm longer than the crayon', 'The crayon is longer than the marker', 'Both are equal', 'The marker is 10 cm longer'],
    correctAnswer: 'The marker is 7 cm longer than the crayon',
    explanation: "16 cm − 9 cm = 7 cm difference.",
    hint1: "16 is greater than 9 by 7.",
    hint2: "16 − 9 = 7 cm.",
    visualData: { items: [{ label: 'Crayon (9 cm)', len: 9, color: '#f59e0b' }, { label: 'Marker (16 cm)', len: 16, color: '#6366f1' }] }
  },
  {
    id: 27, districtId: 2, category: 'COMPARE LENGTH', visual: 'length_bars',
    questionText: "Pencil 1 is 18 cm. Pencil 2 is 11 cm. How much longer is Pencil 1?",
    options: ['7 cm', '6 cm', '8 cm', '29 cm'],
    correctAnswer: '7 cm',
    explanation: "18 cm − 11 cm = 7 cm.",
    hint1: "Subtract 11 from 18.",
    hint2: "18 − 11 = 7 cm.",
    visualData: { items: [{ label: 'Pencil 1 (18 cm)', len: 18, color: '#f97316' }, { label: 'Pencil 2 (11 cm)', len: 11, color: '#84cc16' }] }
  },
  {
    id: 28, districtId: 2, category: 'COMPARE LENGTH', visual: 'length_bars',
    questionText: "Straw A is 20 cm. Straw B is 15 cm. Which straw is shorter?",
    options: ['Straw B', 'Straw A', 'They are equal', 'Cannot be measured'],
    correctAnswer: 'Straw B',
    explanation: "15 cm is shorter than 20 cm.",
    hint1: "15 is smaller than 20.",
    hint2: "Straw B is 15 cm.",
    visualData: { items: [{ label: 'Straw A (20 cm)', len: 20, color: '#3b82f6' }, { label: 'Straw B (15 cm)', len: 15, color: '#ec4899' }] }
  },
  {
    id: 29, districtId: 2, category: 'COMPARE LENGTH', visual: 'length_bars',
    questionText: "If Ribbon A is 25 cm and Ribbon B is 18 cm, how much must be added to Ribbon B to match Ribbon A?",
    options: ['7 cm', '6 cm', '8 cm', '43 cm'],
    correctAnswer: '7 cm',
    explanation: "25 cm − 18 cm = 7 cm needed.",
    hint1: "What number added to 18 makes 25?",
    hint2: "18 + 7 = 25 cm.",
    visualData: { items: [{ label: 'Ribbon A (25 cm)', len: 25, color: '#a855f7' }, { label: 'Ribbon B (18 cm)', len: 18, color: '#10b981' }] }
  },
  {
    id: 30, districtId: 2, category: 'COMPARE LENGTH', visual: 'length_bars',
    questionText: "A paintbrush is 21 cm. A pencil is 14 cm. Which item is longer and by how much?",
    options: ['Paintbrush by 7 cm', 'Pencil by 7 cm', 'Paintbrush by 5 cm', 'Pencil by 5 cm'],
    correctAnswer: 'Paintbrush by 7 cm',
    explanation: "21 cm − 14 cm = 7 cm. The paintbrush is longer by 7 cm.",
    hint1: "Paintbrush is 21 cm (larger number).",
    hint2: "21 − 14 = 7 cm.",
    visualData: { items: [{ label: 'Paintbrush (21 cm)', len: 21, color: '#e11d48' }, { label: 'Pencil (14 cm)', len: 14, color: '#ca8a04' }] }
  },

  // ── WORLD 3: RIBBON RIVER (Ordering lengths shortest to longest) ────────────
  {
    id: 31, districtId: 3, category: 'ORDER LENGTH', visual: 'length_bars',
    questionText: "Order these ribbons from SHORTEST to LONGEST: Blue (8 cm), Red (15 cm), Green (5 cm).",
    options: ['Green (5 cm) → Blue (8 cm) → Red (15 cm)', 'Red (15 cm) → Blue (8 cm) → Green (5 cm)', 'Blue (8 cm) → Green (5 cm) → Red (15 cm)', 'Green (5 cm) → Red (15 cm) → Blue (8 cm)'],
    correctAnswer: 'Green (5 cm) → Blue (8 cm) → Red (15 cm)',
    explanation: "5 cm < 8 cm < 15 cm. The correct order is Green → Blue → Red.",
    hint1: "Find the smallest length first (5 cm).",
    hint2: "5 cm, then 8 cm, then 15 cm.",
    visualData: { items: [{ label: 'Blue (8 cm)', len: 8, color: '#3b82f6' }, { label: 'Red (15 cm)', len: 15, color: '#ef4444' }, { label: 'Green (5 cm)', len: 5, color: '#22c55e' }] }
  },
  {
    id: 32, districtId: 3, category: 'ORDER LENGTH', visual: 'length_bars',
    questionText: "Order from LONGEST to SHORTEST: Rope A (24 cm), Rope B (12 cm), Rope C (30 cm).",
    options: ['Rope C (30 cm) → Rope A (24 cm) → Rope B (12 cm)', 'Rope B (12 cm) → Rope A (24 cm) → Rope C (30 cm)', 'Rope A (24 cm) → Rope C (30 cm) → Rope B (12 cm)', 'Rope C (30 cm) → Rope B (12 cm) → Rope A (24 cm)'],
    correctAnswer: 'Rope C (30 cm) → Rope A (24 cm) → Rope B (12 cm)',
    explanation: "30 cm > 24 cm > 12 cm. From longest to shortest: Rope C → Rope A → Rope B.",
    hint1: "Start with the biggest number (30 cm).",
    hint2: "30 cm, then 24 cm, then 12 cm.",
    visualData: { items: [{ label: 'Rope A (24 cm)', len: 24, color: '#d97706' }, { label: 'Rope B (12 cm)', len: 12, color: '#0284c7' }, { label: 'Rope C (30 cm)', len: 30, color: '#7c3aed' }] }
  },
  {
    id: 33, districtId: 3, category: 'ORDER LENGTH', visual: 'length_bars',
    questionText: "Which string is the SHORTEST among String 1 (14 cm), String 2 (9 cm), and String 3 (18 cm)?",
    options: ['String 2 (9 cm)', 'String 1 (14 cm)', 'String 3 (18 cm)', 'All are equal'],
    correctAnswer: 'String 2 (9 cm)',
    explanation: "9 cm is the smallest number among 14, 9, and 18 cm.",
    hint1: "Look for the lowest centimetre value.",
    hint2: "9 cm is the smallest.",
    visualData: { items: [{ label: 'String 1', len: 14, color: '#ec4899' }, { label: 'String 2', len: 9, color: '#10b981' }, { label: 'String 3', len: 18, color: '#6366f1' }] }
  },
  {
    id: 34, districtId: 3, category: 'ORDER LENGTH', visual: 'length_bars',
    questionText: "Which object is the LONGEST among Pencil (16 cm), Crayon (8 cm), and Ruler (30 cm)?",
    options: ['Ruler (30 cm)', 'Pencil (16 cm)', 'Crayon (8 cm)', 'All are equal'],
    correctAnswer: 'Ruler (30 cm)',
    explanation: "30 cm is the greatest length among 16, 8, and 30 cm.",
    hint1: "Look for the biggest number.",
    hint2: "30 cm is larger than 16 and 8 cm.",
    visualData: { items: [{ label: 'Pencil', len: 16, color: '#f59e0b' }, { label: 'Crayon', len: 8, color: '#ef4444' }, { label: 'Ruler', len: 30, color: '#8b5cf6' }] }
  },
  {
    id: 35, districtId: 3, category: 'ORDER LENGTH', visual: 'length_bars',
    questionText: "Order shortest to longest: Stick A (10 cm), Stick B (22 cm), Stick C (17 cm).",
    options: ['Stick A (10 cm) → Stick C (17 cm) → Stick B (22 cm)', 'Stick B (22 cm) → Stick C (17 cm) → Stick A (10 cm)', 'Stick A (10 cm) → Stick B (22 cm) → Stick C (17 cm)', 'Stick C (17 cm) → Stick A (10 cm) → Stick B (22 cm)'],
    correctAnswer: 'Stick A (10 cm) → Stick C (17 cm) → Stick B (22 cm)',
    explanation: "10 cm < 17 cm < 22 cm. Order is Stick A → Stick C → Stick B.",
    hint1: "10 is smallest, 17 is middle, 22 is largest.",
    hint2: "10 cm → 17 cm → 22 cm.",
    visualData: { items: [{ label: 'Stick A (10 cm)', len: 10, color: '#84cc16' }, { label: 'Stick B (22 cm)', len: 22, color: '#06b6d4' }, { label: 'Stick C (17 cm)', len: 17, color: '#f43f5e' }] }
  },
  {
    id: 36, districtId: 3, category: 'ORDER LENGTH', visual: 'length_bars',
    questionText: "Emma has ribbons measuring 6 cm, 19 cm, and 11 cm. What is the length of the MIDDLE ribbon when sorted?",
    options: ['11 cm', '6 cm', '19 cm', '13 cm'],
    correctAnswer: '11 cm',
    explanation: "Sorted: 6 cm (shortest), 11 cm (middle), 19 cm (longest).",
    hint1: "Arrange 6, 11, 19 in order.",
    hint2: "11 cm is between 6 and 19.",
    visualData: { items: [{ label: 'Ribbon 1', len: 6, color: '#f97316' }, { label: 'Ribbon 2', len: 19, color: '#8b5cf6' }, { label: 'Ribbon 3', len: 11, color: '#10b981' }] }
  },
  {
    id: 37, districtId: 3, category: 'ORDER LENGTH', visual: 'length_bars',
    questionText: "Order longest to shortest: Worm A (4 cm), Worm B (9 cm), Worm C (7 cm).",
    options: ['Worm B (9 cm) → Worm C (7 cm) → Worm A (4 cm)', 'Worm A (4 cm) → Worm C (7 cm) → Worm B (9 cm)', 'Worm B (9 cm) → Worm A (4 cm) → Worm C (7 cm)', 'Worm C (7 cm) → Worm B (9 cm) → Worm A (4 cm)'],
    correctAnswer: 'Worm B (9 cm) → Worm C (7 cm) → Worm A (4 cm)',
    explanation: "9 cm > 7 cm > 4 cm. Worm B → Worm C → Worm A.",
    hint1: "Start with 9 cm.",
    hint2: "9 cm, then 7 cm, then 4 cm.",
    visualData: { items: [{ label: 'Worm A', len: 4, color: '#ec4899' }, { label: 'Worm B', len: 9, color: '#22c55e' }, { label: 'Worm C', len: 7, color: '#eab308' }] }
  },
  {
    id: 38, districtId: 3, category: 'ORDER LENGTH', visual: 'length_bars',
    questionText: "Three books have heights 15 cm, 25 cm, and 20 cm. Order from shortest to tallest.",
    options: ['15 cm → 20 cm → 25 cm', '25 cm → 20 cm → 15 cm', '15 cm → 25 cm → 20 cm', '20 cm → 15 cm → 25 cm'],
    correctAnswer: '15 cm → 20 cm → 25 cm',
    explanation: "15 cm < 20 cm < 25 cm.",
    hint1: "15 is the smallest number.",
    hint2: "15, then 20, then 25.",
    visualData: { items: [{ label: 'Book 1', len: 15, color: '#3b82f6' }, { label: 'Book 2', len: 25, color: '#ef4444' }, { label: 'Book 3', len: 20, color: '#10b981' }] }
  },
  {
    id: 39, districtId: 3, category: 'ORDER LENGTH', visual: 'length_bars',
    questionText: "Which is true when comparing Ribbon X (13 cm), Y (21 cm), and Z (7 cm)?",
    options: ['Ribbon Z is shortest and Ribbon Y is longest', 'Ribbon X is shortest', 'Ribbon Z is longest', 'Ribbon X is longest'],
    correctAnswer: 'Ribbon Z is shortest and Ribbon Y is longest',
    explanation: "7 cm is the shortest (Z) and 21 cm is the longest (Y).",
    hint1: "7 cm is lowest and 21 cm is highest.",
    hint2: "Z is shortest (7 cm) and Y is longest (21 cm).",
    visualData: { items: [{ label: 'Ribbon X', len: 13, color: '#6366f1' }, { label: 'Ribbon Y', len: 21, color: '#f59e0b' }, { label: 'Ribbon Z', len: 7, color: '#ec4899' }] }
  },
  {
    id: 40, districtId: 3, category: 'ORDER LENGTH', visual: 'length_bars',
    questionText: "Order shortest to longest: Paper strip 1 (18 cm), Strip 2 (12 cm), Strip 3 (28 cm).",
    options: ['Strip 2 (12 cm) → Strip 1 (18 cm) → Strip 3 (28 cm)', 'Strip 3 (28 cm) → Strip 1 (18 cm) → Strip 2 (12 cm)', 'Strip 1 (18 cm) → Strip 2 (12 cm) → Strip 3 (28 cm)', 'Strip 2 (12 cm) → Strip 3 (28 cm) → Strip 1 (18 cm)'],
    correctAnswer: 'Strip 2 (12 cm) → Strip 1 (18 cm) → Strip 3 (28 cm)',
    explanation: "12 cm < 18 cm < 28 cm.",
    hint1: "Smallest is 12 cm, largest is 28 cm.",
    hint2: "12 cm → 18 cm → 28 cm.",
    visualData: { items: [{ label: 'Strip 1', len: 18, color: '#06b6d4' }, { label: 'Strip 2', len: 12, color: '#84cc16' }, { label: 'Strip 3', len: 28, color: '#d97706' }] }
  },

  // ── WORLD 4: ANIMAL TRAIL (Word problem addition in cm) ─────────────────────
  {
    id: 41, districtId: 4, category: 'ADD LENGTH', visual: 'bar_model',
    questionText: "Emma joins an 8 cm ribbon and a 7 cm ribbon together. What is the total length?",
    options: ['15 cm', '14 cm', '16 cm', '1 cm'],
    correctAnswer: '15 cm',
    explanation: "8 cm + 7 cm = 15 cm altogether.",
    hint1: "Add 8 and 7.",
    hint2: "8 + 7 = 15 cm.",
    visualData: { partA: 8, partB: 7, total: 15, unit: 'cm' }
  },
  {
    id: 42, districtId: 4, category: 'ADD LENGTH', visual: 'bar_model',
    questionText: "Oliver tapes a 12 cm strip of paper to a 9 cm strip. How long is the combined strip?",
    options: ['21 cm', '20 cm', '22 cm', '3 cm'],
    correctAnswer: '21 cm',
    explanation: "12 cm + 9 cm = 21 cm.",
    hint1: "12 + 9 = ?",
    hint2: "12 + 9 = 21 cm.",
    visualData: { partA: 12, partB: 9, total: 21, unit: 'cm' }
  },
  {
    id: 43, districtId: 4, category: 'ADD LENGTH', visual: 'bar_model',
    questionText: "Leo the Lion builds a bridge using two logs: 14 cm and 11 cm. What is the total bridge length?",
    options: ['25 cm', '24 cm', '26 cm', '3 cm'],
    correctAnswer: '25 cm',
    explanation: "14 cm + 11 cm = 25 cm.",
    hint1: "14 + 11 = ?",
    hint2: "14 + 11 = 25 cm.",
    visualData: { partA: 14, partB: 11, total: 25, unit: 'cm' }
  },
  {
    id: 44, districtId: 4, category: 'ADD LENGTH', visual: 'bar_model',
    questionText: "A train track has a 16 cm straight piece and an 8 cm curved piece. How long is the track?",
    options: ['24 cm', '22 cm', '26 cm', '8 cm'],
    correctAnswer: '24 cm',
    explanation: "16 cm + 8 cm = 24 cm.",
    hint1: "16 + 8 = 24.",
    hint2: "16 + 8 = 24 cm.",
    visualData: { partA: 16, partB: 8, total: 24, unit: 'cm' }
  },
  {
    id: 45, districtId: 4, category: 'ADD LENGTH', visual: 'bar_model',
    questionText: "Sophie stitches a 15 cm lace border to a 15 cm lace border. What is the total length?",
    options: ['30 cm', '25 cm', '35 cm', '20 cm'],
    correctAnswer: '30 cm',
    explanation: "15 cm + 15 cm = 30 cm.",
    hint1: "Double 15 cm.",
    hint2: "15 + 15 = 30 cm.",
    visualData: { partA: 15, partB: 15, total: 30, unit: 'cm' }
  },
  {
    id: 46, districtId: 4, category: 'ADD LENGTH', visual: 'bar_model',
    questionText: "A blue yarn piece is 20 cm. A yellow yarn piece is 14 cm. What is their combined length?",
    options: ['34 cm', '32 cm', '36 cm', '6 cm'],
    correctAnswer: '34 cm',
    explanation: "20 cm + 14 cm = 34 cm.",
    hint1: "20 + 14 = ?",
    hint2: "20 + 14 = 34 cm.",
    visualData: { partA: 20, partB: 14, total: 34, unit: 'cm' }
  },
  {
    id: 47, districtId: 4, category: 'ADD LENGTH', visual: 'bar_model',
    questionText: "Jack connects three 5 cm plastic links in a row. How long is the chain?",
    options: ['15 cm', '10 cm', '20 cm', '12 cm'],
    correctAnswer: '15 cm',
    explanation: "5 cm + 5 cm + 5 cm = 15 cm.",
    hint1: "3 groups of 5 cm.",
    hint2: "5 + 5 + 5 = 15 cm.",
    visualData: { partA: 10, partB: 5, total: 15, unit: 'cm' }
  },
  {
    id: 48, districtId: 4, category: 'ADD LENGTH', visual: 'bar_model',
    questionText: "Emma's pencil case is 18 cm long and her sharpener adds 4 cm when placed at the end. Total length?",
    options: ['22 cm', '20 cm', '24 cm', '14 cm'],
    correctAnswer: '22 cm',
    explanation: "18 cm + 4 cm = 22 cm.",
    hint1: "18 + 4 = 22.",
    hint2: "18 + 4 = 22 cm.",
    visualData: { partA: 18, partB: 4, total: 22, unit: 'cm' }
  },
  {
    id: 49, districtId: 4, category: 'ADD LENGTH', visual: 'bar_model',
    questionText: "Oliver's toy car is 13 cm long and the trailer attached is 12 cm long. What is the total length?",
    options: ['25 cm', '24 cm', '26 cm', '1 cm'],
    correctAnswer: '25 cm',
    explanation: "13 cm + 12 cm = 25 cm.",
    hint1: "13 + 12 = 25.",
    hint2: "13 + 12 = 25 cm.",
    visualData: { partA: 13, partB: 12, total: 25, unit: 'cm' }
  },
  {
    id: 50, districtId: 4, category: 'ADD LENGTH', visual: 'bar_model',
    questionText: "A red straw is 22 cm and a green straw is 13 cm. What is their total joined length?",
    options: ['35 cm', '33 cm', '36 cm', '9 cm'],
    correctAnswer: '35 cm',
    explanation: "22 cm + 13 cm = 35 cm.",
    hint1: "22 + 13 = 35.",
    hint2: "22 + 13 = 35 cm.",
    visualData: { partA: 22, partB: 13, total: 35, unit: 'cm' }
  },

  // ── WORLD 5: METRE MOUNTAIN (Word problem subtraction & cutting lengths) ────
  {
    id: 51, districtId: 5, category: 'SUBTRACT LENGTH', visual: 'bar_model',
    questionText: "Oliver has a 20 cm string. He cuts off 7 cm. How long is the remaining string?",
    options: ['13 cm', '14 cm', '12 cm', '27 cm'],
    correctAnswer: '13 cm',
    explanation: "20 cm − 7 cm = 13 cm remaining.",
    hint1: "Subtract 7 from 20.",
    hint2: "20 − 7 = 13 cm.",
    visualData: { partA: 13, partB: 7, total: 20, unit: 'cm' }
  },
  {
    id: 52, districtId: 5, category: 'SUBTRACT LENGTH', visual: 'bar_model',
    questionText: "Emma has a 25 cm roll of ribbon. She uses 15 cm for a gift. How much ribbon is left?",
    options: ['10 cm', '12 cm', '8 cm', '40 cm'],
    correctAnswer: '10 cm',
    explanation: "25 cm − 15 cm = 10 cm left.",
    hint1: "25 − 15 = ?",
    hint2: "25 − 15 = 10 cm.",
    visualData: { partA: 10, partB: 15, total: 25, unit: 'cm' }
  },
  {
    id: 53, districtId: 5, category: 'SUBTRACT LENGTH', visual: 'bar_model',
    questionText: "A wooden stick was 30 cm long. Oliver sawed off 12 cm. What is the length of the stick now?",
    options: ['18 cm', '16 cm', '20 cm', '42 cm'],
    correctAnswer: '18 cm',
    explanation: "30 cm − 12 cm = 18 cm.",
    hint1: "30 − 12 = 18.",
    hint2: "30 − 12 = 18 cm.",
    visualData: { partA: 18, partB: 12, total: 30, unit: 'cm' }
  },
  {
    id: 54, districtId: 5, category: 'SUBTRACT LENGTH', visual: 'bar_model',
    questionText: "Jack has a 16 cm piece of tape. He uses 9 cm. How much tape does Jack have left?",
    options: ['7 cm', '6 cm', '8 cm', '25 cm'],
    correctAnswer: '7 cm',
    explanation: "16 cm − 9 cm = 7 cm.",
    hint1: "16 − 9 = 7.",
    hint2: "16 − 9 = 7 cm.",
    visualData: { partA: 7, partB: 9, total: 16, unit: 'cm' }
  },
  {
    id: 55, districtId: 5, category: 'SUBTRACT LENGTH', visual: 'bar_model',
    questionText: "A 28 cm ruler broke, losing an 8 cm piece. How long is the remaining part of the ruler?",
    options: ['20 cm', '18 cm', '22 cm', '36 cm'],
    correctAnswer: '20 cm',
    explanation: "28 cm − 8 cm = 20 cm.",
    hint1: "28 − 8 = 20.",
    hint2: "28 − 8 = 20 cm.",
    visualData: { partA: 20, partB: 8, total: 28, unit: 'cm' }
  },
  {
    id: 56, districtId: 5, category: 'SUBTRACT LENGTH', visual: 'bar_model',
    questionText: "Lily had a 24 cm strip of paper. She cut away 14 cm for an art project. How much is left?",
    options: ['10 cm', '12 cm', '8 cm', '38 cm'],
    correctAnswer: '10 cm',
    explanation: "24 cm − 14 cm = 10 cm.",
    hint1: "24 − 14 = 10.",
    hint2: "24 − 14 = 10 cm.",
    visualData: { partA: 10, partB: 14, total: 24, unit: 'cm' }
  },
  {
    id: 57, districtId: 5, category: 'SUBTRACT LENGTH', visual: 'bar_model',
    questionText: "A 35 cm wool yarn piece is trimmed by 15 cm. How long is the yarn now?",
    options: ['20 cm', '18 cm', '22 cm', '50 cm'],
    correctAnswer: '20 cm',
    explanation: "35 cm − 15 cm = 20 cm.",
    hint1: "35 − 15 = 20.",
    hint2: "35 − 15 = 20 cm.",
    visualData: { partA: 20, partB: 15, total: 35, unit: 'cm' }
  },
  {
    id: 58, districtId: 5, category: 'SUBTRACT LENGTH', visual: 'bar_model',
    questionText: "Emma's new pencil was 18 cm long. After sharpening it many times, it is now 11 cm. How much was sharpened away?",
    options: ['7 cm', '6 cm', '8 cm', '29 cm'],
    correctAnswer: '7 cm',
    explanation: "18 cm − 11 cm = 7 cm sharpened away.",
    hint1: "18 − 11 = 7.",
    hint2: "18 − 11 = 7 cm.",
    visualData: { partA: 11, partB: 7, total: 18, unit: 'cm' }
  },
  {
    id: 59, districtId: 5, category: 'SUBTRACT LENGTH', visual: 'bar_model',
    questionText: "A candle was 22 cm tall. After burning, it is 14 cm tall. How much of the candle burned down?",
    options: ['8 cm', '7 cm', '9 cm', '36 cm'],
    correctAnswer: '8 cm',
    explanation: "22 cm − 14 cm = 8 cm burned down.",
    hint1: "22 − 14 = 8.",
    hint2: "22 − 14 = 8 cm.",
    visualData: { partA: 14, partB: 8, total: 22, unit: 'cm' }
  },
  {
    id: 60, districtId: 5, category: 'SUBTRACT LENGTH', visual: 'bar_model',
    questionText: "Oliver has a 40 cm wire. He cuts off 16 cm for a science model. How much wire is left?",
    options: ['24 cm', '22 cm', '26 cm', '56 cm'],
    correctAnswer: '24 cm',
    explanation: "40 cm − 16 cm = 24 cm.",
    hint1: "40 − 16 = 24.",
    hint2: "40 − 16 = 24 cm.",
    visualData: { partA: 24, partB: 16, total: 40, unit: 'cm' }
  },

  // ── WORLD 6: MARKET LANE (Choosing units: cm vs m for real objects) ─────────
  {
    id: 61, districtId: 6, category: 'UNIT SELECTION', visual: 'unit_chart',
    questionText: "Which unit should you use to measure the length of an eraser?",
    options: ['Centimetres (cm)', 'Metres (m)', 'Kilograms (kg)', 'Litres (L)'],
    correctAnswer: 'Centimetres (cm)',
    explanation: "An eraser is small (about 4 cm), so we use centimetres.",
    hint1: "An eraser fits easily in your hand.",
    hint2: "Use cm for small objects.",
    visualData: { item: 'Eraser', estimate: 'about 4 cm', properUnit: 'cm' }
  },
  {
    id: 62, districtId: 6, category: 'UNIT SELECTION', visual: 'unit_chart',
    questionText: "Which unit should you use to measure the height of a classroom door?",
    options: ['Metres (m)', 'Centimetres (cm)', 'Grams (g)', 'Millilitres (mL)'],
    correctAnswer: 'Metres (m)',
    explanation: "A classroom door is tall (about 2 m), so metres is the best unit.",
    hint1: "A door is taller than a tall adult.",
    hint2: "Use metres (m) for tall or large objects.",
    visualData: { item: 'Classroom Door', estimate: 'about 2 m', properUnit: 'm' }
  },
  {
    id: 63, districtId: 6, category: 'UNIT SELECTION', visual: 'unit_chart',
    questionText: "Which unit would you use to measure the length of a swimming pool?",
    options: ['Metres (m)', 'Centimetres (cm)', 'Kilograms (kg)', 'Seconds (s)'],
    correctAnswer: 'Metres (m)',
    explanation: "Swimming pools are very long (about 25 m or 50 m), so we measure them in metres.",
    hint1: "Think of a long distance across water.",
    hint2: "Use metres for long distances.",
    visualData: { item: 'Swimming Pool', estimate: 'about 25 m', properUnit: 'm' }
  },
  {
    id: 64, districtId: 6, category: 'UNIT SELECTION', visual: 'unit_chart',
    questionText: "Which unit is best for measuring the length of your thumb?",
    options: ['Centimetres (cm)', 'Metres (m)', 'Kilometres (km)', 'Litres (L)'],
    correctAnswer: 'Centimetres (cm)',
    explanation: "Your thumb is about 5 cm long, so centimetres is the right unit.",
    hint1: "Your thumb is a small body part.",
    hint2: "Use centimetres (cm).",
    visualData: { item: 'Thumb', estimate: 'about 5 cm', properUnit: 'cm' }
  },
  {
    id: 65, districtId: 6, category: 'UNIT SELECTION', visual: 'unit_chart',
    questionText: "Which unit should be used to measure the length of a school bus?",
    options: ['Metres (m)', 'Centimetres (cm)', 'Milligrams (mg)', 'Hours (h)'],
    correctAnswer: 'Metres (m)',
    explanation: "A school bus is about 10 m long, so metres is the proper unit.",
    hint1: "A bus is very long and carries many children.",
    hint2: "Use metres (m).",
    visualData: { item: 'School Bus', estimate: 'about 10 m', properUnit: 'm' }
  },
  {
    id: 66, districtId: 6, category: 'UNIT SELECTION', visual: 'unit_chart',
    questionText: "Which unit would you use to measure a postage stamp?",
    options: ['Centimetres (cm)', 'Metres (m)', 'Grams (g)', 'Litres (L)'],
    correctAnswer: 'Centimetres (cm)',
    explanation: "A stamp is tiny (about 2 cm to 3 cm), so centimetres is used.",
    hint1: "A stamp is very small on an envelope.",
    hint2: "Use cm.",
    visualData: { item: 'Postage Stamp', estimate: 'about 3 cm', properUnit: 'cm' }
  },
  {
    id: 67, districtId: 6, category: 'UNIT SELECTION', visual: 'unit_chart',
    questionText: "Which unit is best to measure the length of a football field?",
    options: ['Metres (m)', 'Centimetres (cm)', 'Grams (g)', 'Millimetres (mm)'],
    correctAnswer: 'Metres (m)',
    explanation: "A football pitch is about 100 m long.",
    hint1: "A sports field is very big.",
    hint2: "Use metres (m).",
    visualData: { item: 'Football Field', estimate: 'about 100 m', properUnit: 'm' }
  },
  {
    id: 68, districtId: 6, category: 'UNIT SELECTION', visual: 'unit_chart',
    questionText: "Which unit is best to measure the length of a paperclip?",
    options: ['Centimetres (cm)', 'Metres (m)', 'Kilograms (kg)', 'Litres (L)'],
    correctAnswer: 'Centimetres (cm)',
    explanation: "A paperclip is about 3 cm long.",
    hint1: "A paperclip is small.",
    hint2: "Use cm.",
    visualData: { item: 'Paperclip', estimate: 'about 3 cm', properUnit: 'cm' }
  },
  {
    id: 69, districtId: 6, category: 'UNIT SELECTION', visual: 'unit_chart',
    questionText: "Is a classroom whiteboard usually about 2 cm or about 2 m wide?",
    options: ['About 2 m wide', 'About 2 cm wide', 'About 200 m wide', 'About 20 mm wide'],
    correctAnswer: 'About 2 m wide',
    explanation: "2 cm is smaller than your finger! A whiteboard is large, about 2 metres wide.",
    hint1: "2 cm is tiny. 2 m is large.",
    hint2: "Whiteboards are measured in metres.",
    visualData: { item: 'Whiteboard', estimate: 'about 2 m', properUnit: 'm' }
  },
  {
    id: 70, districtId: 6, category: 'UNIT SELECTION', visual: 'unit_chart',
    questionText: "Is a regular writing pencil about 15 cm or about 15 m long?",
    options: ['About 15 cm long', 'About 15 m long', 'About 150 m long', 'About 1.5 cm long'],
    correctAnswer: 'About 15 cm long',
    explanation: "15 m would be as long as a building! A pencil is about 15 cm.",
    hint1: "15 m is gigantic.",
    hint2: "Pencils are about 15 cm long.",
    visualData: { item: 'Pencil', estimate: 'about 15 cm', properUnit: 'cm' }
  },

  // ── WORLD 7: ADVENTURE PARK (Conversion: 100 cm = 1 m) ──────────────────────
  {
    id: 71, districtId: 7, category: 'CONVERSION', visual: 'unit_chart',
    questionText: "How many centimetres are in 1 metre?",
    options: ['100 cm', '10 cm', '50 cm', '1000 cm'],
    correctAnswer: '100 cm',
    explanation: "There are exactly 100 centimetres in 1 metre (1 m = 100 cm).",
    hint1: "'Centi' means one hundred.",
    hint2: "1 m = 100 cm.",
    visualData: { m: 1, cm: 100 }
  },
  {
    id: 72, districtId: 7, category: 'CONVERSION', visual: 'unit_chart',
    questionText: "2 metres is equal to how many centimetres?",
    options: ['200 cm', '20 cm', '2000 cm', '250 cm'],
    correctAnswer: '200 cm',
    explanation: "2 m = 2 × 100 cm = 200 cm.",
    hint1: "Multiply 2 by 100.",
    hint2: "100 cm + 100 cm = 200 cm.",
    visualData: { m: 2, cm: 200 }
  },
  {
    id: 73, districtId: 7, category: 'CONVERSION', visual: 'unit_chart',
    questionText: "300 centimetres is equal to how many metres?",
    options: ['3 m', '30 m', '300 m', '13 m'],
    correctAnswer: '3 m',
    explanation: "300 cm ÷ 100 = 3 m.",
    hint1: "Count in 100s: 100, 200, 300.",
    hint2: "There are 3 hundreds in 300.",
    visualData: { m: 3, cm: 300 }
  },
  {
    id: 74, districtId: 7, category: 'CONVERSION', visual: 'unit_chart',
    questionText: "4 metres is equal to how many centimetres?",
    options: ['400 cm', '40 cm', '440 cm', '4000 cm'],
    correctAnswer: '400 cm',
    explanation: "4 m = 4 × 100 cm = 400 cm.",
    hint1: "4 groups of 100 cm.",
    hint2: "4 × 100 = 400 cm.",
    visualData: { m: 4, cm: 400 }
  },
  {
    id: 75, districtId: 7, category: 'CONVERSION', visual: 'unit_chart',
    questionText: "500 centimetres is equal to how many metres?",
    options: ['5 m', '50 m', '500 m', '15 m'],
    correctAnswer: '5 m',
    explanation: "500 cm ÷ 100 = 5 m.",
    hint1: "How many 100s make 500?",
    hint2: "5 × 100 = 500, so it is 5 m.",
    visualData: { m: 5, cm: 500 }
  },
  {
    id: 76, districtId: 7, category: 'CONVERSION', visual: 'unit_chart',
    questionText: "A rollercoaster safety rope is 1 m 50 cm long. How many centimetres is that in total?",
    options: ['150 cm', '105 cm', '510 cm', '1500 cm'],
    correctAnswer: '150 cm',
    explanation: "1 m = 100 cm. 100 cm + 50 cm = 150 cm in total.",
    hint1: "Change 1 m into 100 cm, then add 50 cm.",
    hint2: "100 + 50 = 150 cm.",
    visualData: { m: 1, extraCm: 50, totalCm: 150 }
  },
  {
    id: 77, districtId: 7, category: 'CONVERSION', visual: 'unit_chart',
    questionText: "Emma jumps 1 m 20 cm. Oliver jumps 120 cm. Who jumped further?",
    options: ['They jumped the exact same distance', 'Emma jumped further', 'Oliver jumped further', 'Cannot compare cm and m'],
    correctAnswer: 'They jumped the exact same distance',
    explanation: "1 m 20 cm = 100 cm + 20 cm = 120 cm. Both jumped 120 cm.",
    hint1: "1 m 20 cm = 100 cm + 20 cm = 120 cm.",
    hint2: "120 cm equals 120 cm.",
    visualData: { m: 1, extraCm: 20, totalCm: 120 }
  },
  {
    id: 78, districtId: 7, category: 'CONVERSION', visual: 'unit_chart',
    questionText: "250 centimetres is equal to:",
    options: ['2 m 50 cm', '25 m', '20 m 5 cm', '2 m 5 cm'],
    correctAnswer: '2 m 50 cm',
    explanation: "200 cm = 2 m. The leftover 50 cm makes it 2 m 50 cm.",
    hint1: "200 cm is 2 m, plus 50 cm left over.",
    hint2: "2 m and 50 cm.",
    visualData: { m: 2, extraCm: 50, totalCm: 250 }
  },
  {
    id: 79, districtId: 7, category: 'CONVERSION', visual: 'unit_chart',
    questionText: "How many 50 cm measuring sticks make 1 metre?",
    options: ['2 sticks', '5 sticks', '10 sticks', '4 sticks'],
    correctAnswer: '2 sticks',
    explanation: "50 cm + 50 cm = 100 cm = 1 m. So 2 sticks make 1 metre.",
    hint1: "50 + 50 = 100.",
    hint2: "Two 50 cm sticks equal 100 cm (1 m).",
    visualData: { sticks: 2, stickLen: 50, target: 100 }
  },
  {
    id: 80, districtId: 7, category: 'CONVERSION', visual: 'unit_chart',
    questionText: "How many 10 cm rods are needed to build a full 1-metre track?",
    options: ['10 rods', '5 rods', '100 rods', '20 rods'],
    correctAnswer: '10 rods',
    explanation: "10 × 10 cm = 100 cm = 1 m. It takes ten 10 cm rods.",
    hint1: "Count by 10s up to 100.",
    hint2: "10, 20, 30, 40, 50, 60, 70, 80, 90, 100 (10 rods).",
    visualData: { rods: 10, rodLen: 10, target: 100 }
  },

  // ── WORLD 8: RACING TRACK (Bar models & length calculations) ────────────────
  {
    id: 81, districtId: 8, category: 'BAR MODEL', visual: 'bar_model',
    questionText: "Emma runs 45 m. Oliver runs 35 m. How many metres did they run in total?",
    options: ['80 m', '70 m', '90 m', '10 m'],
    correctAnswer: '80 m',
    explanation: "45 m + 35 m = 80 m altogether.",
    hint1: "45 + 35 = 80.",
    hint2: "45 + 35 = 80 m.",
    visualData: { partA: 45, partB: 35, total: 80, unit: 'm' }
  },
  {
    id: 82, districtId: 8, category: 'BAR MODEL', visual: 'bar_model',
    questionText: "A 100 m race track has 40 m already completed by Jack. How many metres remain?",
    options: ['60 m', '50 m', '70 m', '140 m'],
    correctAnswer: '60 m',
    explanation: "100 m − 40 m = 60 m remaining.",
    hint1: "100 − 40 = 60.",
    hint2: "100 − 40 = 60 m.",
    visualData: { partA: 40, partB: 60, total: 100, unit: 'm' }
  },
  {
    id: 83, districtId: 8, category: 'BAR MODEL', visual: 'bar_model',
    questionText: "A swimming lane is 50 m. Zoe swims 28 m. How many metres does she have left to reach the end?",
    options: ['22 m', '20 m', '24 m', '78 m'],
    correctAnswer: '22 m',
    explanation: "50 m − 28 m = 22 m left.",
    hint1: "50 − 28 = 22.",
    hint2: "50 − 28 = 22 m.",
    visualData: { partA: 28, partB: 22, total: 50, unit: 'm' }
  },
  {
    id: 84, districtId: 8, category: 'BAR MODEL', visual: 'bar_model',
    questionText: "Liam hops 18 m on the red track and 14 m on the blue track. Total distance hopped?",
    options: ['32 m', '30 m', '34 m', '4 m'],
    correctAnswer: '32 m',
    explanation: "18 m + 14 m = 32 m.",
    hint1: "18 + 14 = 32.",
    hint2: "18 + 14 = 32 m.",
    visualData: { partA: 18, partB: 14, total: 32, unit: 'm' }
  },
  {
    id: 85, districtId: 8, category: 'BAR MODEL', visual: 'bar_model',
    questionText: "A race ribbon was 90 cm long. 35 cm was cut off for the winner's medal. How much ribbon is left?",
    options: ['55 cm', '50 cm', '65 cm', '125 cm'],
    correctAnswer: '55 cm',
    explanation: "90 cm − 35 cm = 55 cm left.",
    hint1: "90 − 35 = 55.",
    hint2: "90 − 35 = 55 cm.",
    visualData: { partA: 55, partB: 35, total: 90, unit: 'cm' }
  },
  {
    id: 86, districtId: 8, category: 'BAR MODEL', visual: 'bar_model',
    questionText: "Emma threw a beanbag 16 m. Oliver threw his beanbag 21 m. By how many metres did Oliver win?",
    options: ['5 m', '4 m', '6 m', '37 m'],
    correctAnswer: '5 m',
    explanation: "21 m − 16 m = 5 m difference.",
    hint1: "21 − 16 = 5.",
    hint2: "21 − 16 = 5 m.",
    visualData: { partA: 16, partB: 5, total: 21, unit: 'm' }
  },
  {
    id: 87, districtId: 8, category: 'BAR MODEL', visual: 'bar_model',
    questionText: "A relay race has 4 legs of 25 m each. What is the total race distance?",
    options: ['100 m', '75 m', '125 m', '50 m'],
    correctAnswer: '100 m',
    explanation: "25 + 25 + 25 + 25 = 100 m in total.",
    hint1: "4 groups of 25.",
    hint2: "25 + 25 = 50, and 50 + 50 = 100 m.",
    visualData: { partA: 50, partB: 50, total: 100, unit: 'm' }
  },
  {
    id: 88, districtId: 8, category: 'BAR MODEL', visual: 'bar_model',
    questionText: "A sports banner is 3 m long. How many centimetres is the banner?",
    options: ['300 cm', '30 cm', '3000 cm', '33 cm'],
    correctAnswer: '300 cm',
    explanation: "3 m = 3 × 100 cm = 300 cm.",
    hint1: "1 m = 100 cm.",
    hint2: "3 × 100 = 300 cm.",
    visualData: { m: 3, cm: 300 }
  },
  {
    id: 89, districtId: 8, category: 'BAR MODEL', visual: 'bar_model',
    questionText: "A jump rope is 2 m 10 cm. In centimetres, this is:",
    options: ['210 cm', '201 cm', '120 cm', '2100 cm'],
    correctAnswer: '210 cm',
    explanation: "2 m = 200 cm. 200 cm + 10 cm = 210 cm.",
    hint1: "2 m is 200 cm, plus 10 cm.",
    hint2: "200 + 10 = 210 cm.",
    visualData: { m: 2, extraCm: 10, totalCm: 210 }
  },
  {
    id: 90, districtId: 8, category: 'BAR MODEL', visual: 'bar_model',
    questionText: "Noah jumped 85 cm. The school record is 100 cm (1 m). How many more centimetres does Noah need to tie the record?",
    options: ['15 cm', '25 cm', '10 cm', '5 cm'],
    correctAnswer: '15 cm',
    explanation: "100 cm − 85 cm = 15 cm needed.",
    hint1: "100 − 85 = 15.",
    hint2: "85 + 15 = 100 cm.",
    visualData: { partA: 85, partB: 15, total: 100, unit: 'cm' }
  },

  // ── WORLD 9: MEASUREMENT PALACE (Mastery & Multi-step challenges) ────────────
  {
    id: 91, districtId: 9, category: 'PALACE MASTERY', visual: 'unit_chart',
    questionText: "Which is LARGER: 1 metre or 95 centimetres?",
    options: ['1 metre (100 cm)', '95 centimetres', 'Both are equal', 'Cannot compare'],
    correctAnswer: '1 metre (100 cm)',
    explanation: "1 metre = 100 cm. 100 cm is larger than 95 cm.",
    hint1: "Remember: 1 metre = 100 centimetres.",
    hint2: "100 cm > 95 cm.",
    visualData: { itemA: '1 m (100 cm)', itemB: '95 cm' }
  },
  {
    id: 92, districtId: 9, category: 'PALACE MASTERY', visual: 'ruler',
    questionText: "An object is placed starting at 3 cm and ending at 11 cm on a ruler. What is its length?",
    options: ['8 cm', '11 cm', '3 cm', '14 cm'],
    correctAnswer: '8 cm',
    explanation: "11 cm − 3 cm = 8 cm. When not starting at 0, subtract the starting mark from the ending mark.",
    hint1: "The object does not start at 0. Subtract the start from the end.",
    hint2: "11 − 3 = 8 cm.",
    visualData: { length: 8, start: 3, end: 11, max: 15, emoji: '🪵' }
  },
  {
    id: 93, districtId: 9, category: 'PALACE MASTERY', visual: 'ruler',
    questionText: "A crayon is placed from 5 cm to 14 cm on a ruler. How long is the crayon?",
    options: ['9 cm', '14 cm', '5 cm', '19 cm'],
    correctAnswer: '9 cm',
    explanation: "14 cm − 5 cm = 9 cm length.",
    hint1: "Subtract start from end: 14 − 5.",
    hint2: "14 − 5 = 9 cm.",
    visualData: { length: 9, start: 5, end: 14, max: 15, emoji: '🖍️' }
  },
  {
    id: 94, districtId: 9, category: 'PALACE MASTERY', visual: 'unit_chart',
    questionText: "Which is SHORTER: 2 m or 190 cm?",
    options: ['190 cm', '2 m (200 cm)', 'Both are equal', 'Cannot tell'],
    correctAnswer: '190 cm',
    explanation: "2 m = 200 cm. 190 cm is smaller than 200 cm, so 190 cm is shorter.",
    hint1: "Convert 2 m to cm (200 cm).",
    hint2: "190 cm is less than 200 cm.",
    visualData: { itemA: '2 m (200 cm)', itemB: '190 cm' }
  },
  {
    id: 95, districtId: 9, category: 'PALACE MASTERY', visual: 'bar_model',
    questionText: "Emma has three ribbons: Red is 12 cm, Blue is 18 cm, and Yellow is 10 cm. Total length?",
    options: ['40 cm', '38 cm', '42 cm', '30 cm'],
    correctAnswer: '40 cm',
    explanation: "12 cm + 18 cm + 10 cm = 40 cm in total.",
    hint1: "12 + 18 = 30. 30 + 10 = 40.",
    hint2: "12 + 18 + 10 = 40 cm.",
    visualData: { partA: 30, partB: 10, total: 40, unit: 'cm' }
  },
  {
    id: 96, districtId: 9, category: 'PALACE MASTERY', visual: 'unit_chart',
    questionText: "A classroom is 7 metres long. How many centimetres is that?",
    options: ['700 cm', '70 cm', '7000 cm', '77 cm'],
    correctAnswer: '700 cm',
    explanation: "7 m = 7 × 100 cm = 700 cm.",
    hint1: "7 groups of 100 cm.",
    hint2: "7 × 100 = 700 cm.",
    visualData: { m: 7, cm: 700 }
  },
  {
    id: 97, districtId: 9, category: 'PALACE MASTERY', visual: 'bar_model',
    questionText: "Oliver's desk is 80 cm long. Emma's desk is 1 m (100 cm) long. How much longer is Emma's desk?",
    options: ['20 cm', '10 cm', '30 cm', '80 cm'],
    correctAnswer: '20 cm',
    explanation: "100 cm − 80 cm = 20 cm difference.",
    hint1: "1 m = 100 cm. 100 − 80 = 20.",
    hint2: "100 − 80 = 20 cm.",
    visualData: { partA: 80, partB: 20, total: 100, unit: 'cm' }
  },
  {
    id: 98, districtId: 9, category: 'PALACE MASTERY', visual: 'unit_chart',
    questionText: "True or False: 1 metre is the exact same length as 100 centimetres.",
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: "True! 1 metre is defined as exactly 100 centimetres.",
    hint1: "1 m = 100 cm.",
    hint2: "They are completely identical lengths.",
    visualData: { statement: '1 m = 100 cm', truth: true }
  },
  {
    id: 99, districtId: 9, category: 'PALACE MASTERY', visual: 'bar_model',
    questionText: "A rope was 1 m (100 cm) long. 45 cm was cut off. What is the remaining length?",
    options: ['55 cm', '65 cm', '45 cm', '145 cm'],
    correctAnswer: '55 cm',
    explanation: "100 cm − 45 cm = 55 cm remaining.",
    hint1: "100 − 45 = 55.",
    hint2: "100 − 45 = 55 cm.",
    visualData: { partA: 55, partB: 45, total: 100, unit: 'cm' }
  },
  {
    id: 100, districtId: 9, category: 'PALACE MASTERY', visual: 'unit_chart',
    questionText: "Grand Challenge: If you join a 60 cm rod and a 40 cm rod, how many metres do you have?",
    options: ['1 metre (1 m)', '2 metres (2 m)', '10 metres (10 m)', '100 metres (100 m)'],
    correctAnswer: '1 metre (1 m)',
    explanation: "60 cm + 40 cm = 100 cm = 1 metre (1 m). You are a Grand Measuring Master!",
    hint1: "60 + 40 = 100 cm.",
    hint2: "100 cm equals 1 metre.",
    visualData: { partA: 60, partB: 40, total: 100, m: 1 }
  },
];

export default RAW_QUESTIONS;
