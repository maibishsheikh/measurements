// src/utils/narration.js
// Pedagogical narration scripts for Measurement: Length in cm & m

export function say(text)       { return { text, style: 'statement' }; }
export function ask(text)       { return { text, style: 'question' }; }
export function cheer(text)     { return { text, style: 'celebration' }; }
export function emphasize(text) { return { text, style: 'emphasis' }; }
export function think(text)     { return { text, style: 'thinking' }; }
export function celebrate(text) { return { text, style: 'celebration' }; }
export function instruct(text)  { return { text, style: 'instruction' }; }
export function encourage(text) { return { text, style: 'encouragement' }; }

// ─── Intro Screen ─────────────────────────────────────────────────────────────
export function introNarration() {
  return [
    say("Welcome to Measurement Length in centimetres and metres!"),
    say("Join Emma and Oliver to explore how we measure, compare, and solve real-world length problems!"),
  ];
}

// ─── Wonder Phase ─────────────────────────────────────────────────────────────
export function wonderNarration() {
  return [
    think("Have you ever wondered how long your pencil really is, or how tall a classroom door stands?"),
    say("Centimetres help us measure small objects, while metres help us measure long distances."),
    ask("Let's investigate how to measure accurately from zero!"),
  ];
}

// ─── Story Phase ──────────────────────────────────────────────────────────────
export function storyNarration(panelIndex) {
  switch (panelIndex) {
    case 0:
      return [
        say("Emma found a shiny yellow ruler on her desk. What are all these little numbered marks for, she asked Roo the robot."),
        emphasize("This ruler helps us measure length! Each mark from 0 is 1 centimetre, or cm for short."),
      ];
    case 1:
      return [
        say("Oliver placed his sharp orange pencil along the ruler. He lined up the eraser at 0, and the pencil tip reached all the way to 15!"),
        cheer("Look at that! Because the tip touches 15, your pencil is exactly 15 centimetres long!"),
      ];
    case 2:
      return [
        say("How long is the classroom door? asked Emma. Our 30 cm ruler is way too short to measure the whole doorway!"),
        emphasize("For big and long distances, we use metres! It takes 100 centimetres joined together to make 1 metre."),
      ];
    case 3:
      return [
        say("Now Emma and Oliver can measure ribbons, pencils, desks, and entire corridors with centimetres and metres!"),
        celebrate("You are now ready to be a Measuring Champion! Let's test your skills in the simulation labs!"),
      ];
    default:
      return [];
  }
}

// ─── Simulate Phase Stations ──────────────────────────────────────────────────
export function simStationIntro(stationIndex) {
  switch (stationIndex) {
    case 0:
      return [
        instruct("Station A: Ruler Workbench! Place the item at 0 cm and tap the correct ending centimetre mark!"),
      ];
    case 1:
      return [
        instruct("Station B: Ribbon Sorter! Compare lengths and tap the ribbons from shortest to longest!"),
      ];
    case 2:
      return [
        instruct("Station C: Metre Builder! Place measuring rods into the track to build an exact 1-metre (100 cm) length!"),
      ];
    case 3:
      return [
        instruct("Station D: Length Bar Model Studio! Solve joining and cutting length word problems!"),
      ];
    default:
      return [];
  }
}

// ─── Practice (Play) Phase ────────────────────────────────────────────────────
export function playQuestionNarration(questionText) {
  return [
    ask(questionText),
  ];
}

export function playCorrectNarration(streak = 1) {
  if (streak >= 5) {
    return [
      celebrate("Incredible streak! You are a true measuring prodigy!"),
    ];
  }
  if (streak >= 3) {
    return [
      cheer("Fantastic work! Three in a row!"),
    ];
  }
  const compliments = [
    "Spot on! Great measuring!",
    "Correct! Well done!",
    "Excellent thinking!",
    "Super job! That's right!",
  ];
  return [
    say(compliments[Math.floor(Math.random() * compliments.length)]),
  ];
}

export function playWrongNarration() {
  const hints = [
    "Not quite! Look closely at the numbers and try again.",
    "Give it another shot! Remember to count carefully.",
    "Keep going! Check the starting and ending marks.",
  ];
  return [
    encourage(hints[Math.floor(Math.random() * hints.length)]),
  ];
}

export function playHint1Narration() {
  return [
    think("Here is a helpful clue! Check the difference between the lengths."),
  ];
}

export function playHint2Narration() {
  return [
    emphasize("Key rule: 100 centimetres make 1 whole metre!"),
  ];
}

export function districtCompleteNarration() {
  return [
    celebrate("World Complete! You have unlocked the next measuring territory!"),
  ];
}

// ─── Boss Battles ─────────────────────────────────────────────────────────────
export function bossStartNarration() {
  return [
    emphasize("Boss Battle started! Answer all questions correctly with 3 lives to claim your reward!"),
  ];
}

export function bossWinNarration() {
  return [
    celebrate("Victory! You conquered the boss and earned the special Champion Badge!"),
  ];
}

// ─── Reflect Phase ────────────────────────────────────────────────────────────
export function reflectNarration() {
  return [
    say("Time to reflect on your learning! Review your key takeaways and check your scorecard."),
  ];
}

export function reflectCompleteNarration() {
  return [
    celebrate("Congratulations! You are officially a Grand Measuring Master!"),
  ];
}
