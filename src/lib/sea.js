// Pixel art sea drawn at both sides of the page. Everything is painted on a small canvas that CSS
// scales up, so one canvas pixel is one "art pixel". The middle stays empty for the content.

const FRAME_MS = 1000 / 15;
const CONTENT_WIDTH = 1180 + 2 * 14; // --content in global.css, plus a margin

// Sprites look to the right. Each letter is a colour of the sprite's palette; a dot is empty.
const SPRITES = {
  small: ["a...aaa..", "aa.aaaaa.", ".aaaaaaea", "aa.abbbb.", "a...bbb.."],
  striped: [
    "......ccc.....",
    "....aabaaa....",
    "a..aaabaaaba..",
    "aa.aaabaaabaa.",
    "aaaaaabaaabaea",
    "aa.aaabaaabaa.",
    "a..aaabaaaba..",
    "....aabaaa....",
    ".....cc.......",
  ],
  tall: [
    ".....ccc...",
    "....ccc....",
    "a..aabaa...",
    "aa.aabaaba.",
    ".aaaabaabea",
    ".aaaabaabaa",
    "aa.aabaaba.",
    "a..aabaa...",
    "....ccc....",
    ".....ccc...",
  ],
  sunfish: [
    "...c............",
    "...cc...........",
    "...cc...........",
    "...ccc..........",
    "...ccc..........",
    "...cccc.........",
    "....aaaaaaa.....",
    "..aaaaaaaaaaa...",
    ".caaaaaaaaaaaa..",
    "ccaaaaaaaaaaaaa.",
    "ccaaaaaaaaaaeaa.",
    "ccaaaaaaaaaaaaaa",
    "ccaaaaacaaaaaaac",
    "ccaaaaccaaaaaaaa",
    "ccabaaacaaaaabb.",
    "ccabbaaaaaabbbb.",
    ".cabbbbbbbbbbb..",
    "..bbbbbbbbbbb...",
    "....bbbbbbb.....",
    "...cccc.........",
    "...ccc..........",
    "...ccc..........",
    "...cc...........",
    "...cc...........",
    "...c............",
  ],
  sunfishStep: [
    "..c.............",
    "..cc............",
    "..cc............",
    "..ccc...........",
    "...ccc..........",
    "...cccc.........",
    "....aaaaaaa.....",
    "..aaaaaaaaaaa...",
    ".caaaaaaaaaaaa..",
    "ccaaaaaaaaaaaaa.",
    "ccaaaaaaaaaaeaa.",
    "ccaaaaaaaaaaaaaa",
    "ccaaaaacaaaaaaac",
    "ccaaaaccaaaaaaaa",
    "ccabaaacaaaaabb.",
    "ccabbaaaaaabbbb.",
    ".cabbbbbbbbbbb..",
    "..bbbbbbbbbbb...",
    "....bbbbbbb.....",
    "...cccc.........",
    "...ccc..........",
    "..ccc...........",
    "..cc............",
    "..cc............",
    "..c.............",
  ],
  octopus: [
    "..........................",
    "................aaaaaa....",
    "......aaaa...aaaaaaaaaaa..",
    "bb.aaaaaaaaaaaaaaaabbaaaa.",
    "..aa...aaaaaaaaaaaaaabbaaa",
    "baaaaaaaaaaaaaeaaaaaaaaaaa",
    "....aaaaaaaaaaaaaaaaaaaaaa",
    "baaaa..aaaaaaacaaaaaaaaac.",
    "......aaac...ccccaaaaacc..",
    "bbaaaac.........cccccc....",
    "..........................",
  ],
  octopusStep: [
    "..baa.....................",
    "....aaa.........aaaaaa....",
    "......aaaa...aaaaaaaaaaa..",
    "baaa....aaaaaaaaaaabbaaaa.",
    "...aaaaaaaaaaaaaaaaaabbaaa",
    "......aaaaaaaaeaaaaaaaaaaa",
    "baaaaaaaaaaaaaaaaaaaaaaaaa",
    "......aaaaaaaacaaaaaaaaac.",
    "...aaaaaac...ccccaaaaacc..",
    "baaa...aac......cccccc....",
    ".....baac.................",
  ],
  seahorse: [
    "..ccc....",
    "..caaa...",
    ".caaaaa..",
    ".caaeaaaa",
    "..aaaaaaa",
    "..aaaa...",
    "..aaa....",
    ".caabba..",
    "caaabbba.",
    "caaabbba.",
    ".caabbba.",
    "..aabba..",
    "..aaba...",
    "..aaa....",
    "..aa.....",
    "..aa.aa..",
    "..aa..a..",
    "...aaaa..",
  ],
  crab: [
    ".aa.......aa.",
    "a.a.......a.a",
    "aa..e...e..aa",
    ".a..a...a..a.",
    "..aaaaaaaaa..",
    "..aabbbbbaa..",
    ".a.aaaaaaa.a.",
    "a..a.....a..a",
  ],
  crabStep: [
    ".aa.......aa.",
    "a.a.......a.a",
    "aa..e...e..aa",
    ".a..a...a..a.",
    "..aaaaaaaaa..",
    "..aabbbbbaa..",
    "..aaaaaaaaa..",
    ".a..a...a..a.",
  ],
  drone: [
    "..ccccc.....ccccc...",
    "....c.........c.....",
    "...ccc.......ccc....",
    "...aaaaaaaaaaaaaa...",
    "c.aaaaaaaaaaaadddda.",
    "c.aaaaaaaaaaaddfeedd",
    ".caaddaaddaaaddeeedd",
    "c.bbbbbbbbbbbbddddb.",
    "c..bbbbbbbbbbbbbbb..",
    "....c.........c.....",
    "..cccccc....cccccc..",
  ],
  droneSpin: [
    "...ccc.......ccc....",
    "....c.........c.....",
    "...ccc.......ccc....",
    "...aaaaaaaaaaaaaa...",
    "..aaaaaaaaaaaadddda.",
    "c.aaaaaaaaaaaddfeedd",
    ".caaddaaddaaaddeeedd",
    "c.bbbbbbbbbbbbddddb.",
    "...bbbbbbbbbbbbbbb..",
    "....c.........c.....",
    "..cccccc....cccccc..",
  ],
  coral: [
    "...a....a..",
    "a..a.a..a.a",
    "aa.aaa.aa.a",
    ".aaba..abaa",
    "..aba.aba..",
    "...abaab...",
    "....aba....",
    "....aba....",
  ],
  rock: ["....aaaa....", "..aaaaaabb..", ".aaaaaaabbb.", "aaaaaaabbbbb", "aaaaabbbbbbb"],
  starfish: ["...a...", "...a...", "aaabaaa", ".aabaa.", ".aa.aa.", ".a...a."],
};

const THEMES = {
  light: {
    water: ["#d9eeeb", "#cbe7e4", "#bbdfdc", "#aad5d3", "#98cac9", "#87bebf"],
    sand: ["#ecdfc0", "#dccba3", "#c9b588"],
    weeds: [
      ["#2f8f6b", "#247556"],
      ["#5aa860", "#458a4c"],
      ["#0b6b66", "#084f4b"],
    ],
    bubble: "#f4fbfa",
    eye: "#1a1d21",
    coral: ["#e58a7b", "#f3b3a6"],
    rock: ["#a39c8d", "#857e70"],
    starfish: ["#e09a4a", "#f2bd78"],
    crab: ["#d4553f", "#ee8a70"],
    drone: { a: "#f7f4ec", b: "#c9c6bb", c: "#3f4a52", d: "#0b6b66", e: "#10201f", f: "#ffffff" },
    beam: "rgb(255 250 214 / 45%)",
    fish: {
      orange: ["#ee7f38", "#fff6e8", "#c65f20"],
      yellow: ["#f2c33d", "#3a4650", "#cf9c1f"],
      teal: ["#14857f", "#7cc9c2", "#0b6b66"],
      silver: ["#8496a6", "#dbe4e9", "#64778a"],
      red: ["#c92f2f", "#e8695d", "#9c1f24"],
      gold: ["#eba832", "#fbdf9d", "#c07c1c"],
      pink: ["#d9688c", "#f7c6d4", "#b04a6c"],
    },
  },
  dark: {
    water: ["#143330", "#122e2d", "#10292a", "#0e2426", "#0c1f22", "#0a1a1e"],
    sand: ["#4b4335", "#3d372c", "#302b23"],
    weeds: [
      ["#23694f", "#1a5140"],
      ["#3c7445", "#2d5a35"],
      ["#1c6f69", "#14524e"],
    ],
    bubble: "#4f8d88",
    eye: "#0a1012",
    coral: ["#9c5348", "#bf7568"],
    rock: ["#45423c", "#34312c"],
    starfish: ["#a66d30", "#c98f50"],
    crab: ["#b04937", "#cf705a"],
    drone: { a: "#d8d4ca", b: "#98958b", c: "#6d7a80", d: "#2c8780", e: "#0a1012", f: "#ffffff" },
    beam: "rgb(255 240 170 / 16%)",
    fish: {
      orange: ["#d8733a", "#efe2cf", "#a9521f"],
      yellow: ["#d3a935", "#27323a", "#a87f1c"],
      teal: ["#48b3aa", "#a5e3dc", "#2c8780"],
      silver: ["#7b8d9c", "#bccad3", "#586a7a"],
      red: ["#b83232", "#d5655a", "#8a2226"],
      gold: ["#cc9433", "#ecd08d", "#9c681d"],
      pink: ["#c65f80", "#ecbccb", "#994361"],
    },
  },
};

// `y` is the depth, from 0 (top) to 1 (just above the sand). Negative speeds swim to the left.
// `beat` is how many
// times per second it moves, and `large` ones are drawn at twice their size if they fit. The first six are always there; wider sides get more.
const FISH = [
  { sprite: "sunfish", color: "silver", y: 0.24, speed: 4, beat: 1.5, large: true },
  { sprite: "sunfish", color: "silver", y: 0.5, speed: -3, beat: 1.2, large: true },
  { sprite: "octopus", color: "red", y: 0.74, speed: -7, beat: 2 },
  { sprite: "octopus", color: "red", y: 0.89, speed: 6, beat: 1.6 },
  { sprite: "striped", color: "orange", y: 0.45, speed: 9 },
  { sprite: "small", color: "teal", y: 0.12, speed: -13, school: true },
  { sprite: "tall", color: "yellow", y: 0.8, speed: 6 },
  { sprite: "small", color: "pink", y: 0.21, speed: 12, school: true },
];
// They float in place among the weeds, one at each side, looking at the content.
const SEAHORSES = [
  { color: "gold", x: 0.3, y: 0.66 },
  { color: "pink", x: 0.65, y: 0.62 },
];
const SCHOOL = [
  [0, 0],
  [-12, 5],
  [-10, -7],
];

// An underwater drone, after the thesis. It crosses, rests out of sight, and comes back.
const DRONE = { speed: 14, rest: 25, firstRest: 4, depths: [0.64, 0.2], beam: 16 };

const makeCanvas = (width, height) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
};

// `flip` mirrors the sprite; `skip` leaves out that many columns at the back, to wag the tail.
const paintSprite = (rows, colors, { flip = false, skip = 0 } = {}) => {
  const width = rows[0].length;
  const canvas = makeCanvas(width, rows.length);
  const ctx = canvas.getContext("2d");
  rows.forEach((row, y) => {
    for (let x = skip; x < width; x++) {
      if (row[x] === ".") continue;
      ctx.fillStyle = colors[row[x]];
      ctx.fillRect(flip ? width - 1 - x : x, y, 1, 1);
    }
  });
  return canvas;
};

// Twice the size with the same pixels as the rest: corners are filled in, so curves stay smooth
// (the Scale2x method).
const enlarge = (rows) =>
  rows.flatMap((row, y) => {
    const lines = ["", ""];
    for (let x = 0; x < row.length; x++) {
      const up = rows[y - 1]?.[x] ?? ".";
      const down = rows[y + 1]?.[x] ?? ".";
      const left = row[x - 1] ?? ".";
      const right = row[x + 1] ?? ".";
      const corner = (a, b, c, d) => (a === b && a !== c && b !== d ? a : row[x]);
      lines[0] += corner(left, up, down, right) + corner(up, right, left, down);
      lines[1] += corner(down, left, right, up) + corner(right, down, up, left);
    }
    return lines;
  });

// The drone with its light in front, which opens one pixel up and down every three.
const paintDrone = (rows, { drone, beam }, flip) => {
  const body = paintSprite(rows, drone);
  const canvas = makeCanvas(body.width + DRONE.beam, rows.length + 4);
  const ctx = canvas.getContext("2d");
  if (flip) {
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
  }
  ctx.fillStyle = beam;
  for (let i = 0; i < DRONE.beam; i++) {
    const open = 1 + Math.floor(i / 3);
    ctx.fillRect(body.width + i, 8 - open, 1, 2 * open);
  }
  ctx.drawImage(body, 0, 2);
  return canvas;
};

// Always the same sequence, so the seabed keeps its shape when the window is resized.
const makeRandom = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

export const createSea = (canvas) => {
  const ctx = canvas.getContext("2d");
  const fish = FISH.map((item) => ({ ...item, at: Math.random() }));
  let time = 0;
  let scene;
  let request = 0;
  let last = 0;

  const build = () => {
    const theme = THEMES[document.documentElement.dataset.theme] ?? THEMES.light;
    const pageWidth = document.documentElement.clientWidth;
    const scale = pageWidth >= 1700 ? 4 : 3;
    const width = Math.ceil(pageWidth / scale);
    const height = Math.ceil(window.innerHeight / scale);
    const side = Math.floor((pageWidth - CONTENT_WIDTH) / 2 / scale);
    const floor = height - 14;
    const random = makeRandom(7);
    const pick = (list) => list[Math.floor(random() * list.length)];
    const sides = [0, width - side];

    canvas.width = width;
    canvas.height = height;
    canvas.style.width = `${width * scale}px`;
    canvas.style.height = `${height * scale}px`;

    const colorsOf = ([a, b, c]) => ({ a, b, c, e: theme.eye });
    const sprite = (name, colors, { large, ...options } = {}) => {
      const rows = SPRITES[name];
      const fits = rows[0].length * 2 <= side;
      return paintSprite(large && fits ? enlarge(rows) : rows, colorsOf(colors), options);
    };

    // Water in bands, with a checkered row where two of them meet, and the sand below.
    const backdrop = makeCanvas(width, height);
    const back = backdrop.getContext("2d");
    const band = Math.ceil(floor / theme.water.length);
    theme.water.forEach((color, index) => {
      back.fillStyle = color;
      back.fillRect(0, index * band, width, height);
      if (index === 0) return;
      for (let x = 0; x < width; x++) {
        back.fillRect(x, index * band - (x % 2 ? 1 : 2), 1, 1);
        if (x % 4 === 0) back.fillRect(x, index * band - 4, 1, 1);
      }
    });
    const sandTop = (x) => floor + Math.round(Math.sin(x / 9) * 1.5 + Math.sin(x / 23));
    for (let x = 0; x < width; x++) {
      back.fillStyle = theme.sand[1];
      back.fillRect(x, sandTop(x), 1, height);
      back.fillStyle = theme.sand[0];
      back.fillRect(x, sandTop(x), 1, 2);
    }
    for (let i = 0; i < width; i++) {
      back.fillStyle = pick([theme.sand[0], theme.sand[2]]);
      back.fillRect(Math.floor(random() * width), floor + 5 + Math.floor(random() * 9), 2, 1);
    }

    const weeds = [];
    const crabs = [];
    const bubbles = [];
    sides.forEach((left, index) => {
      const place = (name, colors, at) => {
        const image = sprite(name, colors);
        const x = left + Math.round(at * (side - image.width));
        back.drawImage(image, x, sandTop(x + image.width / 2) - image.height + 2);
      };
      place("rock", theme.rock, index ? 0.85 : 0.1);
      if (side > 34) place("coral", theme.coral, index ? 0.3 : 0.8);
      const star = sprite("starfish", theme.starfish);
      back.drawImage(star, left + Math.round((index ? 0.15 : 0.6) * (side - 7)), floor + 6);

      const count = Math.max(3, Math.round(side / 9));
      for (let i = 0; i < count; i++) {
        weeds.push({
          x: left + 2 + Math.round(((i + random() * 0.7) / count) * (side - 5)),
          length: Math.round(14 + random() * random() * Math.min(70, height * 0.3)),
          phase: random() * 6,
          colors: pick(theme.weeds),
        });
      }
      crabs.push({ left, range: side - 13, phase: index * 0.8 + 0.2, speed: 4 + index });
      for (let i = 0; i < 4; i++) {
        bubbles.push({ x: left + 2 + random() * (side - 6), phase: random(), size: 1 + (i % 3) });
      }
    });

    // What is erased at the end of every frame: the middle, with a pixelated edge.
    const mask = makeCanvas(width, height);
    const hole = mask.getContext("2d");
    hole.fillRect(side, 0, width - 2 * side, height);
    for (let y = 0; y < height; y++) {
      const depth = [1, 0, 2, 0][y % 4];
      hole.fillRect(side - depth, y, depth, 1);
      hole.fillRect(width - side, y, depth, 1);
    }

    const swimmers = fish.slice(0, Math.max(6, Math.min(FISH.length, Math.round(side / 8))));
    for (const item of swimmers) {
      const flip = item.speed < 0;
      const { large } = item;
      const colors = theme.fish[item.color];
      // A second drawing if there is one; if not, the same one wagging its tail.
      const step = `${item.sprite}Step`;
      item.frames = SPRITES[step]
        ? [item.sprite, step].map((name) => sprite(name, colors, { flip, large }))
        : [0, 1].map((skip) => sprite(item.sprite, colors, { flip, skip, large }));
    }
    const seahorses = SEAHORSES.map(({ color, x, y }, index) => ({
      x: sides[index] + Math.round(x * (side - 9)),
      y: Math.round(y * floor),
      frames: [0, 1].map((skip) =>
        sprite("seahorse", theme.fish[color], { flip: index === 1, skip }),
      ),
    }));
    const crabFrames = ["crab", "crabStep"].map((name) => sprite(name, theme.crab));
    const droneFrames = [false, true].map((flip) =>
      ["drone", "droneSpin"].map((name) => paintDrone(SPRITES[name], theme, flip)),
    );
    scene = {
      ...{ theme, width, height, side, floor, sandTop },
      ...{ backdrop, mask, weeds, crabs, crabFrames, droneFrames, bubbles, seahorses, swimmers },
    };
  };

  const drawWeed = ({ x, length, phase, colors }) => {
    const base = scene.sandTop(x) + 2;
    for (let i = 0; i < length; i++) {
      const sway = Math.round(Math.sin(time * 0.9 + phase + i / 9) * Math.min(3, i / 9));
      ctx.fillStyle = colors[i % 6 < 3 ? 0 : 1];
      ctx.fillRect(x + sway, base - i, 2, 1);
      if (i > 3 && i < length - 2 && i % 6 < 2) ctx.fillRect(x + sway + 2, base - i, 2, 1);
      if (i > 3 && i < length - 2 && (i + 3) % 6 < 2) ctx.fillRect(x + sway - 2, base - i, 2, 1);
    }
  };

  const drawBubble = ({ x, phase, size }) => {
    const rise = (time * 0.05 + phase) % 1;
    const left = Math.round(x + Math.sin(time * 1.5 + phase * 9) * 1.5);
    const top = Math.round(scene.floor * (1 - rise));
    ctx.fillStyle = scene.theme.bubble;
    if (size < 3) return ctx.fillRect(left, top, size, size);
    ctx.fillRect(left + 1, top, 2, 1);
    ctx.fillRect(left + 1, top + 3, 2, 1);
    ctx.fillRect(left, top + 1, 1, 2);
    ctx.fillRect(left + 3, top + 1, 1, 2);
  };

  // Walks to one end, rests, and comes back.
  const drawCrab = ({ left, range, phase, speed }) => {
    const turn = (((time * speed) / (range + 20) + phase) % 2) * (range + 20);
    const there = turn < range + 20 ? turn : 2 * (range + 20) - turn;
    const at = Math.max(0, Math.min(range, there - 10));
    const walking = at > 0 && at < range;
    const x = Math.round(left + at);
    const image = scene.crabFrames[walking ? Math.floor(time * 5) % 2 : 0];
    ctx.drawImage(image, x, scene.sandTop(x + 6) - 4);
  };

  // The way across leaves out the width of the content, so what goes behind it comes out at the
  // other side right after. `along` is how far an image is on that way, and the result is its x.
  const HIDDEN = 20;
  const wayOf = (image) => 2 * (scene.side + image.width + HIDDEN);
  const toScreen = (along, image) => {
    const x = along - image.width;
    const { width, side } = scene;
    return Math.round(x < side + HIDDEN ? x : x + width - 2 * side - image.width - HIDDEN);
  };

  const drawFish = ({ frames, speed, y, at, school, beat = 4 }, index) => {
    const image = frames[Math.floor(time * beat + index) % 2];
    const way = wayOf(image);
    const top = y * (scene.floor - 24) + 10 + Math.sin(time * 0.8 + index * 2) * 2;
    for (const [behind, below] of school ? SCHOOL : SCHOOL.slice(0, 1)) {
      const along = (at * way + behind * Math.sign(speed) + way) % way;
      ctx.drawImage(image, toScreen(along, image), Math.round(top + below));
    }
  };

  const drawSeahorse = ({ frames, x, y }, index) => {
    const left = x + Math.round(Math.sin(time * 0.35 + index * 2) * 3);
    const top = y + Math.round(Math.sin(time * 0.9 + index * 3) * 4);
    ctx.drawImage(frames[Math.floor(time * 6) % 2], left, top);
  };

  const drawDrone = () => {
    const way = wayOf(scene.droneFrames[0][0]);
    const trip = way / DRONE.speed + DRONE.rest;
    const clock = time - DRONE.firstRest;
    const count = Math.floor(clock / trip);
    const done = (clock - count * trip) * DRONE.speed;
    if (clock < 0 || done > way) return;
    const back = count % 2;
    const image = scene.droneFrames[back][Math.floor(time * 7) % 2];
    const top = DRONE.depths[back] * scene.floor + Math.sin(time * 1.2) * 2;
    ctx.drawImage(image, toScreen(back ? way - done : done, image), Math.round(top));
  };

  const draw = () => {
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(scene.backdrop, 0, 0);
    scene.weeds.forEach(drawWeed);
    scene.bubbles.forEach(drawBubble);
    scene.swimmers.forEach(drawFish);
    scene.seahorses.forEach(drawSeahorse);
    drawDrone();
    scene.crabs.forEach(drawCrab);
    ctx.globalCompositeOperation = "destination-out";
    ctx.drawImage(scene.mask, 0, 0);
  };

  const tick = (now) => {
    request = requestAnimationFrame(tick);
    if (now - last < FRAME_MS) return;
    // After a hidden tab, carries on from where it was instead of jumping.
    const seconds = Math.min(now - last, 100) / 1000;
    last = now;
    time += seconds;
    for (const item of scene.swimmers) {
      item.at = (item.at + (item.speed * seconds) / wayOf(item.frames[0]) + 1) % 1;
    }
    draw();
  };

  return {
    // Draws the scene again, for a new window size or colour mode.
    refresh() {
      build();
      draw();
    },
    play() {
      cancelAnimationFrame(request);
      request = requestAnimationFrame(tick);
    },
    pause() {
      cancelAnimationFrame(request);
    },
  };
};
