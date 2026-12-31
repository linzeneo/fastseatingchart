import type {
  SeatingChartState as Chart,
  TableElement as Table,
  Person,
} from "./seating-types";
export const layouts = [
  "Traditional Rows (24)",
  "Partner Pairs (24)",
  "Pods of 4 (24)",
  "U-Shape Seminar (20)",
  "Pods of 6 (30)",
  "6 Round Tables of 8 (48)",
  "Banquet Long Tables (48)",
  "Head Table + 6 Rounds (56)",
  "Intimate Dinner (32)",
];
export function table(
  shape: Table["shape"],
  label: string,
  x: number,
  y: number,
  width: number,
  height: number,
  n: number,
): Table {
  return {
    id: label,
    label,
    shape,
    x,
    y,
    width,
    height,
    seatCount: n,
    seatAssignments: Array(n).fill(null),
  };
}
export function layout(k: number) {
  const t: Table[] = [];
  if (k < 5) t.push(table("stage-board", "Whiteboard", 340, 20, 320, 40, 0));
  if (k === 7) t.push(table("head-table", "Head table", 80, 5, 840, 132, 8));
  const [count, cols, n, w, h, top] = [
    [24, 6, 1, 144, 104, 100],
    [12, 3, 2, 290, 106, 100],
    [6, 3, 4, 290, 226, 90],
    [20, 1, 1, 112, 69, 90],
    [5, 3, 6, 306, 220, 90],
    [6, 3, 8, 320, 310, 20],
    [4, 2, 12, 470, 288, 30],
    [6, 3, 8, 320, 260, 140],
    [4, 2, 8, 410, 300, 30],
  ][k];
  for (let i = 0; i < count; i++) {
    let x = (((i % cols) + 0.5) * 1000) / cols - w / 2,
      y =
        top +
        ((Math.floor(i / cols) + 0.5) * (680 - top)) / Math.ceil(count / cols) -
        h / 2;
    if (k === 3) {
      x = i < 14 ? (i % 2 ? 860 : 28) : 144 + (i - 14) * 120;
      y = i < 14 ? 84 + Math.floor(i / 2) * 74 : 602;
    }
    if (k === 4 && i >= 3) x += 165;
    t.push(
      table(
        n === 1
          ? "single-desk"
          : n === 2
            ? "desk-pair"
            : k === 5 || k === 7
              ? "round"
              : "rect",
        (n === 1 ? "Desk " : n === 2 ? "Pair " : "Table ") + (i + 1),
        Math.round(x),
        Math.round(y),
        w,
        h,
        n,
      ),
    );
  }
  return t;
}
export function sample(k: number): Chart {
  const tables = layout(k),
    names =
      "Ava Liam Mia Noah Isla Leo Zoe Kai Ella Finn Ruby Theo Maya Jude Ivy Owen Nora Ezra Luna Arlo Lily Max Emma Luca Alice Ben Clara David Eva Felix Grace Henry Iris Jack Kira Louis Mila Nico Olive Paul Quinn Rose Sam Tara Uma Victor Wren Yara Ada Cole Dean Eden Fran Gus Hope Ian".split(
        " ",
      );
  let i = 0;
  for (const t of tables)
    t.seatAssignments = t.seatAssignments.map(() => String(i++));
  return {
    id: String(k),
    mode: k < 5 ? "classroom" : "wedding",
    title: k < 5 ? "My classroom" : "Our reception",
    canvasWidth: 1000,
    canvasHeight: 680,
    tables,
    people: names.slice(0, i).map((name, j) => ({
      id: String(j),
      name:
        name +
        " " +
        "Chen Brooks Shah Reed Davis Kim Patel Clark Hill Park Jones Bell".split(
          " ",
        )[j % 12],
    })),
    constraints: [
      { id: "a", type: "keep-apart", personAId: "0", personBId: "15" },
    ],
  };
}
export function parse(s: string): Person[] {
  return s
    .split(/\r?\n/)
    .map((line, i) => {
      let [name, group] = line
        .split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/)
        .map((a) => a.trim().replace(/^"|"$/g, "").replaceAll('""', '"'));
      return { id: String(i), name, group };
    })
    .filter((p, i) => p.name && (i || p.name.toLowerCase() !== "name"));
}
export function violations(c: Chart) {
  const m = new Map<string, Table>();
  for (const t of c.tables)
    for (const p of t.seatAssignments) if (p != null) m.set(p, t);
  return c.constraints.filter((r) => {
    const a = m.get(r.personAId),
      b = m.get(r.personBId);
    if (!a || !b) return false;
    return r.type === "keep-together"
      ? a !== b
      : a === b ||
          (a.seatCount === 1 &&
            b.seatCount === 1 &&
            Math.hypot(
              Math.max(0, a.x - b.x - b.width, b.x - a.x - a.width),
              Math.max(0, a.y - b.y - b.height, b.y - a.y - a.height),
            ) < 32);
  });
}
export type Seat = [number, number];
export function slots(c: Chart) {
  return c.tables.flatMap((t, i) =>
    t.seatAssignments.map((_, j): Seat => [i, j]),
  );
}
export function swap(c: Chart, [i, j]: Seat, [a, b]: Seat) {
  let x = c.tables[i].seatAssignments,
    y = c.tables[a].seatAssignments;
  [x[j], y[b]] = [y[b], x[j]];
}
export function solve(input: Chart, seed = 1, shuffle = true) {
  let c = structuredClone(input),
    rng = () =>
      (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  let seats = slots(c),
    used = new Set(c.tables.flatMap((t) => t.seatAssignments)),
    p = c.people.filter((a) => shuffle || !used.has(a.id));
  for (let i = p.length - 1; i > 0; i--) {
    let j = Math.floor(rng() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  let board = c.tables.find((t) => t.shape === "stage-board"),
    dist = ([i]: Seat) => Math.abs(c.tables[i].y - (board?.y ?? 0));
  p.sort(
    (a, b) =>
      Number(b.tag === "front-row") - Number(a.tag === "front-row") ||
      (a.group ?? "").localeCompare(b.group ?? ""),
  );
  let j = 0;
  for (const [i, s] of seats.sort((a, b) => dist(a) - dist(b))) {
    let t = c.tables[i];
    if (shuffle || !t.seatAssignments[s])
      t.seatAssignments[s] = p[j++]?.id ?? null;
  }
  const at = ([i, j]: Seat) => c.tables[i].seatAssignments[j];
  for (let i = 0; i < 200; i++) {
    let bad = violations(c);
    if (!bad.length) break;
    let r = bad[i % bad.length],
      a = seats.find((s) => at(s) === r.personAId)!,
      b = seats.find((s) => at(s) === r.personBId)!;
    if (i % 2) [a, b] = [b, a];
    let choices =
      r.type === "keep-together"
        ? seats.filter((s) => s[0] === b[0] && at(s) !== at(b))
        : seats;
    if (!choices.length) continue;
    let d = choices[Math.floor(rng() * choices.length)];
    swap(c, a, d);
    if (violations(c).length >= bad.length) swap(c, a, d);
  }
  return c;
}
export const historyPush = (h: Chart[], c: Chart) => [...h.slice(-19), c];
export function csv(c: Chart) {
  return [
    "Table,Seat #,Name,Group,Tag,Notes",
    ...c.people.map((p) => {
      let t = c.tables.find((t) => t.seatAssignments.includes(p.id));
      return [
        t?.label ?? "Unseated",
        t ? t.seatAssignments.indexOf(p.id) + 1 : "",
        p.name,
        p.group,
        p.tag,
        p.notes,
      ]
        .map((x) => '"' + String(x ?? "").replaceAll('"', '""') + '"')
        .join(",");
    }),
  ].join("\r\n");
}
