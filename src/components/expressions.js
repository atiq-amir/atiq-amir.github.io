// Position of each face in the sheet.
const CALM = 0, HAPPY = 1, LAUGH = 2, SURPRISED = 3, SMIRK = 4, WINK = 5, ANGRY = 6, GRIMACE = 7;
const SAD = 8, FEAR = 9, DISGUST = 10, CONTEMPT = 11, SKEPTIC = 12, THINK = 13, YAWN = 14, BORED = 15;

// Height of the eyes in each face of the sheet, on the 1024 grid.
export const EYE_Y = [533, 529, 531, 529, 547, 536, 544, 531, 564, 552, 553, 564, 560, 552, 531, 566];

// face: [upper, lower]. in: fade time in ms. hold: time on screen in ms.
const make = (upper, lower = upper, ms = 160, hold = 1600) => ({ face: [upper, lower], in: ms, hold });

export const FACES = {
  calm: make(CALM),
  // universal emotions
  happy: make(HAPPY),
  surprised: make(SURPRISED, SURPRISED, 70, 1100),
  angry: make(ANGRY, ANGRY, 140),
  sad: make(SAD, SAD, 380, 2000),
  fear: make(FEAR, FEAR, 80, 1400),
  disgust: make(DISGUST, DISGUST, 180),
  contempt: make(CONTEMPT, CONTEMPT, 300),
  // blended states
  happilySurprised: make(SURPRISED, HAPPY, 90),
  angrilyDisgusted: make(ANGRY, DISGUST),
  sadlyAngry: make(SAD, ANGRY, 300),
  fearfullySurprised: make(SURPRISED, FEAR, 80),
  happilyDisgusted: make(DISGUST, HAPPY),
  smugDoubt: make(SKEPTIC, SMIRK, 240),
  // conversational cues
  browFlash: make(SURPRISED, CALM, 60, 260),
  greet: make(CALM, HAPPY, 150, 900),
  really: make(SKEPTIC, SKEPTIC, 220),
  thinking: make(THINK, THINK, 300, 2600),
  impressed: make(SURPRISED, SMIRK, 200),
  wink: make(WINK, SMIRK, 80, 900),
  laugh: make(LAUGH, LAUGH, 80, 620),
  chuckle: make(LAUGH, HAPPY, 80, 140),
  // timing and drag
  grin: make(HAPPY),
  grimace: make(GRIMACE),
  annoyed: make(ANGRY, CONTEMPT, 120, 2200),
  bored: make(BORED, BORED, 700, 6000),
  yawn: make(YAWN, YAWN, 500, 2400),
};

// The Download CV button asks for these.
export const LAUGH_OUT = "avatar:laugh";
export const LAUGH_END = "avatar:laugh-end";

export const EMOTIONS = ["happy", "surprised", "angry", "sad", "fear", "disgust", "contempt"];
export const BLENDS = ["happilySurprised", "angrilyDisgusted", "sadlyAngry", "fearfullySurprised", "happilyDisgusted", "smugDoubt"];
export const CUES = ["greet", "really", "thinking", "impressed", "bored"];

// Upper faces whose eyes follow the pointer. "thinking" keeps its own glance
// aside; shut eyes have no opening, so they need no entry here.
export const GAZING = new Set([CALM, HAPPY, SURPRISED, SMIRK, WINK, ANGRY, SAD, FEAR, CONTEMPT, SKEPTIC, DISGUST, BORED]);
