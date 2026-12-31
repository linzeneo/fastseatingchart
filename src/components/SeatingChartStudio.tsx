"use client";
import { useState, useEffect, useRef } from "react";
import {
  Shuffle,
  Download,
  Undo2,
  Plus,
  Users,
  GraduationCap,
  Heart,
  CheckCircle2,
  Grid2X2,
  LockKeyhole,
  Pencil,
} from "lucide-react";
import {
  table,
  layouts,
  layout,
  sample,
  parse,
  solve,
  swap,
  violations,
  historyPush,
  csv,
  type Seat,
} from "../lib/seating-engine";
import type {
  SeatingChartState as Chart,
  TableElement as Table,
  Person,
  Constraint,
} from "../lib/seating-types";
import { event } from "../lib/analytics";
function download(data: Blob, ext: string) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(data);
  a.download = "fastseatingchart." + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  event("result_download", { format: ext });
}
export default function Studio({ initial }: { initial: number }) {
  const [c, set] = useState(() => sample(initial)),
    [history, H] = useState<Chart[]>([]),
    [panel, P] = useState(""),
    [index, I] = useState(0),
    [chosen, S] = useState<Seat | string>(),
    [saved, B] = useState<Chart[]>([]),
    [ready, R] = useState(false),
    [error, E] = useState(""),
    [zoom, Z] = useState(false);
  const svg = useRef<SVGSVGElement>(null),
    drag = useRef<{
      x: number;
      y: number;
      i: number;
      source?: Seat | string;
      moved: boolean;
    }>(undefined);
  const w = c.mode === "wedding",
    accent = w ? "#b45309" : "#0f766e",
    light = w ? "#fff1df" : "#e3f5f1",
    bad = violations(c),
    people = new Map(c.people.map((p) => [p.id, p])),
    assigned = new Set(
      c.tables.flatMap((t) => t.seatAssignments).filter(Boolean),
    ),
    t = c.tables[index];
  useEffect(() => {
    try {
      let list: Chart[] = JSON.parse(localStorage.getItem("charts") || "[]");
      B(list);
      set(list.find((a) => a.id === String(initial)) ?? sample(initial));
    } catch {
      E("Storage unavailable");
    }
    R(true);
    event("tool_start");
  }, [initial]);
  useEffect(() => {
    if (!ready) return;
    B((old) => {
      // Visiting a preset should not consume a named slot.
      if (
        !old.some((a) => a.id === c.id) &&
        layouts[Number(c.id)] &&
        JSON.stringify(c) === JSON.stringify(sample(Number(c.id)))
      )
        return old;
      let list = [c, ...old.filter((a) => a.id !== c.id)];
      if (list.length > 5) {
        E("Five slots full. Save JSON or delete a slot.");
        return old;
      }
      try {
        localStorage.setItem("charts", JSON.stringify(list));
      } catch {
        E("Save failed. Export JSON.");
      }
      return list;
    });
  }, [ready, c]);
  function change(fn: (a: Chart) => void) {
    let a = structuredClone(c);
    fn(a);
    commit(a);
  }
  function commit(a: Chart) {
    H(historyPush(history, c));
    set(a);
    S(undefined);
    P("");
  }
  function undo() {
    if (history.length) {
      set(history.at(-1)!);
      H(history.slice(0, -1));
      S(undefined);
      P("");
    }
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        P("");
        S(undefined);
      }
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key === "z" &&
        !(e.target as Element).matches("input,textarea")
      ) {
        e.preventDefault();
        undo();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  function run(shuffle = true, chart = c) {
    commit(solve(chart, Date.now(), shuffle));
    event("tool_complete");
  }
  function place(dest: Seat, src = chosen) {
    if (src === undefined) {
      S(dest);
      return;
    }
    change((a) => {
      if (typeof src === "string") {
        for (let q of a.tables)
          q.seatAssignments = q.seatAssignments.map((v) =>
            v === src ? null : v,
          );
        a.tables[dest[0]].seatAssignments[dest[1]] = src;
      } else swap(a, src, dest);
    });
  }
  function start(e: React.PointerEvent, i: number, source?: Seat | string) {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { i, x: e.clientX, y: e.clientY, source, moved: false };
  }
  function move(e: React.PointerEvent, end = false) {
    const d = drag.current;
    if (!d) return;
    let dx = e.clientX - d.x,
      dy = e.clientY - d.y,
      scale = 1000 / svg.current!.getBoundingClientRect().width;
    if (Math.hypot(dx, dy) > 5) d.moved = true;
    if (end) drag.current = undefined;
    if (d.source !== undefined) {
      if (!end) {
        if (d.moved && typeof d.source === "string") S(d.source);
        return;
      }
      if (!d.moved) {
        if (typeof d.source === "string") S(d.source);
        else place(d.source);
        return;
      }
      let target = document
        .elementFromPoint(e.clientX, e.clientY)
        ?.closest("[data-seat]")
        ?.getAttribute("data-seat");
      if (target) place(target.split(",").map(Number) as Seat, d.source);
      else S(undefined);
      return;
    }
    let q = c.tables[d.i],
      el = svg.current!.querySelectorAll("[data-table]")[d.i];
    if (!d.moved) {
      if (end) {
        I(d.i);
        P("Edit table");
      }
      return;
    }
    let clamp = (v: number, max: number) =>
        Math.min(max, Math.max(0, Math.round(v / 20) * 20)),
      x = clamp(q.x + dx * scale, 1000 - q.width),
      y = clamp(q.y + dy * scale, 680 - q.height);
    el.setAttribute("transform", "translate(" + x + " " + y + ")");
    if (end) change((a) => Object.assign(a.tables[d.i], { x, y }));
  }
  function png() {
    let img = new Image(),
      canvas = document.createElement("canvas");
    canvas.width = 2000;
    canvas.height = 1500;
    let ctx = canvas.getContext("2d")!;
    img.onload = () => {
      ctx.scale(2, 2);
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, 1000, 750);
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 26px sans-serif";
      ctx.fillText(c.title, 24, 44, 940);
      ctx.drawImage(img, 0, 70, 1000, 680);
      canvas.toBlob((b) => b && download(b, "png"));
    };
    img.src =
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(new XMLSerializer().serializeToString(svg.current!));
  }
  const buttons = [
    "Clear & paste your own list",
    "Add rule",
    "Add furniture",
    "Charts",
    "Export",
  ];
  return (
    <section
      className={"studio " + (w ? "warm" : "")}
      data-clarity-mask="true"
      onPointerMove={(e) => move(e)}
      onPointerUp={(e) => move(e, true)}
      onPointerCancel={() => {
        drag.current = undefined;
        svg.current
          ?.querySelectorAll("[data-table]")
          .forEach((el, i) =>
            el.setAttribute(
              "transform",
              "translate(" + c.tables[i].x + " " + c.tables[i].y + ")",
            ),
          );
      }}
    >
      <div className="tools">
        <div className="tabs">
          {["Classroom", "Wedding / Event"].map((v, i) => (
            <button
              key={v}
              className={+w === i ? "active" : ""}
              onClick={() => {
                if (+w !== i)
                  commit(
                    saved.find((a) => a.id === String(i ? 5 : 0)) ??
                      sample(i ? 5 : 0),
                  );
              }}
            >
              {i ? <Heart /> : <GraduationCap />}
              {v}
            </button>
          ))}
        </div>
        <button onClick={() => P("Charts")}>
          {c.title}
          <Pencil />
        </button>
        <button aria-label="Undo" disabled={!history.length} onClick={undo}>
          <Undo2 />
        </button>
        <button className="primary" onClick={() => run()}>
          <Shuffle />
          Smart Shuffle
        </button>
        <button onClick={() => P("Export")}>
          <Download />
          Export
        </button>
      </div>
      <div className="workspace">
        <div className="side">
          <h3>
            <Users />
            {w ? "Guest list" : "Roster"}{" "}
            <small>
              {assigned.size}/{c.people.length} seated
            </small>
          </h3>
          <button className="paste" onClick={() => P(buttons[0])}>
            <Plus />
            {buttons[0]}
          </button>
          <div className="rules">
            <b>Seating rules</b>
            <button onClick={() => P("Add rule")}>+ Add rule</button>
            {c.constraints.map((r) => (
              <div key={r.id}>
                <button
                  aria-label="Remove rule"
                  onClick={() =>
                    change(
                      (a) =>
                        (a.constraints = a.constraints.filter(
                          (v) => v.id !== r.id,
                        )),
                    )
                  }
                >
                  ×
                </button>
                {r.type === "keep-apart" ? "Keep apart" : "Keep together"}
                <br />
                {people.get(r.personAId)?.name} ·{" "}
                {people.get(r.personBId)?.name}
              </div>
            ))}
            <strong
              role="status"
              style={{
                color:
                  bad.length || assigned.size < c.people.length
                    ? "#a95706"
                    : "#087966",
              }}
            >
              <CheckCircle2 />
              {bad.length
                ? bad.length +
                  (bad.length === 1 ? " rule violation" : " rule violations")
                : assigned.size < c.people.length
                  ? "Check unseated names"
                  : "All rules satisfied"}
            </strong>
          </div>
          <div className="flex justify-between items-center">
            <b>{c.people.length - assigned.size} unseated</b>
            <button onClick={() => run(false)}>Auto-assign</button>
          </div>
          <div className="list">
            {[...c.people]
              .sort((a, b) => +assigned.has(a.id) - +assigned.has(b.id))
              .map((p, i) => (
                <div key={p.id}>
                  <button
                    className={chosen === p.id ? "active" : ""}
                    onPointerDown={(e) => start(e, -1, p.id)}
                  >
                    <i>{p.name[0]}</i>
                    {p.name}
                  </button>
                  <button
                    onClick={() => {
                      I(c.people.indexOf(p));
                      P("Edit person");
                    }}
                  >
                    {c.tables.find((q) => q.seatAssignments.includes(p.id))
                      ?.label ?? "Place"}{" "}
                    <Pencil />
                  </button>
                </div>
              ))}
          </div>
        </div>
        <div className="room">
          <div className="tools">
            <Grid2X2 />
            <select
              aria-label="Layout"
              value=""
              onChange={(e) => {
                let k = +e.target.value;
                commit(solve({ ...c, tables: layout(k) }, 1, false));
                event("template_switch", { layout: k });
              }}
            >
              <option disabled value="">
                {layouts.find(
                  (_, k) =>
                    JSON.stringify(
                      layout(k).map((t) => t.shape + t.seatCount),
                    ) ===
                    JSON.stringify(c.tables.map((t) => t.shape + t.seatCount)),
                ) ?? "Custom layout"}
              </option>
              {layouts.map(
                (v, i) =>
                  i >= 5 === w && (
                    <option key={v} value={i}>
                      {v}
                    </option>
                  ),
              )}
            </select>
            <button onClick={() => P("Add furniture")}>
              <Plus />
              Add furniture
            </button>
            <button onClick={() => Z(!zoom)}>{zoom ? "Fit" : "Zoom +"}</button>
          </div>
          <h2 className="print">{c.title}</h2>
          <div className="paper">
            <svg
              ref={svg}
              viewBox="0 0 1000 680"
              width="1000"
              height="680"
              style={{ minWidth: zoom ? 980 : 0 }}
              fontFamily="Arial,sans-serif"
              textAnchor="middle"
              fill="#172938"
            >
              {c.tables.map(
                (
                  {
                    shape,
                    width: a,
                    height: b,
                    x,
                    y,
                    label,
                    seatAssignments: ids,
                    seatCount: n,
                  },
                  i,
                ) => {
                  let round = shape === "round",
                    desk = n <= 2,
                    cols = Math.ceil(n / 2),
                    sw = round
                      ? Math.min(84, a * 0.27)
                      : desk
                        ? a / n - 8
                        : (a - 12) / cols - 5,
                    sh = desk ? b - 34 : 42;
                  return (
                    <g
                      key={i}
                      data-table=""
                      transform={"translate(" + x + " " + y + ")"}
                      onPointerDown={(e) => start(e, i)}
                    >
                      {round ? (
                        <ellipse
                          cx={a / 2}
                          cy={b / 2}
                          rx={a * 0.35}
                          ry={b * 0.34}
                          fill={light}
                          stroke={accent}
                        />
                      ) : (
                        <rect
                          width={a}
                          height={b}
                          rx="10"
                          stroke={n ? "#abc1c3" : accent}
                          fill={n ? light : accent}
                        />
                      )}
                      <text
                        x={a / 2}
                        y={n && desk ? 21 : b / 2 + 5}
                        fontSize="15"
                        fontWeight="bold"
                        fill={n ? accent : "white"}
                      >
                        {label.slice(0, Math.floor(a / 10))}
                      </text>
                      {ids.map((id, j) => {
                        let angle =
                            ((j + (n % 4 === 0 ? 0.5 : 0)) * 2 * Math.PI) / n,
                          xx = round
                            ? a / 2 + ((a - sw - 4) / 2) * Math.sin(angle)
                            : desk
                              ? ((j + 0.5) * a) / n
                              : 6 + (((j % cols) + 0.5) * (a - 12)) / cols,
                          yy = round
                            ? b / 2 - ((b - sh - 4) / 2) * Math.cos(angle)
                            : desk
                              ? 28 + sh / 2
                              : j < cols
                                ? 30
                                : b - 30,
                          name = people.get(id ?? "")?.name ?? "+ Empty",
                          selected =
                            chosen === id || String(chosen) === i + "," + j;
                        let words = name.split(" "),
                          lines =
                            words.length > 1 && name.length > sw / 10
                              ? [words.shift()!, words.join(" ")]
                              : [name];
                        return (
                          <g
                            key={j}
                            data-seat={[i, j].join()}
                            onPointerDown={(e) => start(e, i, [i, j])}
                          >
                            <title>{name}</title>
                            <rect
                              x={xx - sw / 2}
                              y={yy - sh / 2}
                              width={sw}
                              height={sh}
                              rx="7"
                              fill={selected ? accent : "white"}
                              stroke={selected ? accent : "#cbd8dc"}
                            />
                            {lines.map((line, l) => (
                              <text
                                key={l}
                                x={xx}
                                y={yy + 5 + 16 * (l - (lines.length - 1) / 2)}
                                fontWeight="600"
                                fontSize={desk ? 17 : 14}
                                textLength={
                                  line.length > (sw - 8) / (desk ? 10 : 8)
                                    ? sw - 9
                                    : undefined
                                }
                                lengthAdjust="spacingAndGlyphs"
                                fill={selected ? "white" : "#142637"}
                              >
                                {line.length > sw / 6
                                  ? line.slice(0, Math.floor(sw / 6) - 1) + "…"
                                  : line}
                              </text>
                            ))}
                          </g>
                        );
                      })}
                    </g>
                  );
                },
              )}
            </svg>
          </div>
          <div className="hint">
            {chosen !== undefined
              ? "Select a destination seat"
              : "Click two seats to swap · Drag furniture to move · Click a label to edit"}
            <span>
              <LockKeyhole />
              {error || "Saved on this device"}
            </span>
          </div>
        </div>
      </div>
      <div className="print">
        <h2>{c.title} — Seating list</h2>
        <table>
          <tbody>
            {[...c.people]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((p) => {
                let q = c.tables.find((v) => v.seatAssignments.includes(p.id));
                return (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{q?.label ?? "Unseated"}</td>
                    <td>{q && q.seatAssignments.indexOf(p.id) + 1}</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
      {panel && (
        <div className="overlay" onClick={() => P("")}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="float-right" onClick={() => P("")}>
              ×
            </button>
            <h3>{panel}</h3>
            {panel === buttons[0] && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  let people = parse(
                    String(new FormData(e.currentTarget).get("names")),
                  );
                  run(true, { ...c, people, constraints: [] });
                }}
              >
                <textarea
                  name="names"
                  placeholder="One name per line, optionally followed by , Group"
                />
                <input
                  type="file"
                  accept=".csv"
                  onChange={async (e) => {
                    let file = e.target.files?.[0],
                      box = e.target.form!.querySelector("textarea")!;
                    if (file) box.value = await file.text();
                  }}
                />
                <button type="submit" className="primary">
                  Replace &amp; Auto-Seat
                </button>
              </form>
            )}
            {panel === "Add rule" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  let data = Object.fromEntries(
                    new FormData(e.currentTarget),
                  ) as Record<string, string>;
                  if (data.personAId === data.personBId)
                    return alert("Select two different people");
                  change((a) =>
                    a.constraints.push({
                      ...data,
                      id: crypto.randomUUID(),
                    } as Constraint),
                  );
                  event("constraint_add");
                }}
              >
                <select name="type">
                  <option value="keep-apart">Keep apart</option>
                  <option value="keep-together">Keep together</option>
                </select>
                {["personAId", "personBId"].map((v, i) => (
                  <select
                    required
                    key={v}
                    name={v}
                    defaultValue={c.people[i]?.id}
                  >
                    {c.people.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                ))}
                <button>Add rule</button>
              </form>
            )}
            {panel === "Add furniture" &&
              [
                "Round table",
                "Banquet table",
                "Desk pair",
                "Whiteboard",
                "Stage",
                "Dance floor",
                "Sweetheart table",
                "Head table",
              ].map((v, i) => (
                <button
                  key={v}
                  onClick={() =>
                    change((a) =>
                      a.tables.push({
                        ...table(
                          (
                            [
                              "round",
                              "rect",
                              "desk-pair",
                              "stage-board",
                              "stage-board",
                              "stage-board",
                              "head-table",
                              "head-table",
                            ] as const
                          )[i],
                          v,
                          300,
                          180,
                          i === 7 ? 600 : 320,
                          [300, 180, 100, 40, 80, 200, 100, 140][i],
                          [8, 8, 2, 0, 0, 0, 2, 8][i],
                        ),
                        id: crypto.randomUUID(),
                      }),
                    )
                  }
                >
                  + {v}
                </button>
              ))}
            {panel === "Edit table" && t && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  let f = new FormData(e.currentTarget);
                  change((a) => {
                    let q = a.tables[index];
                    q.label = String(f.get("label"));
                    let n = Number(f.get("count"));
                    if (n !== q.seatCount) {
                      q.seatCount = n;
                      q.seatAssignments = Array.from(
                        { length: n },
                        (_, j) => q.seatAssignments[j] ?? null,
                      );
                      q.width = Math.max(
                        q.width,
                        Math.ceil(n / 2) * 85,
                        q.shape === "round" ? 420 : 0,
                      );
                      q.height = Math.max(
                        q.height,
                        q.shape === "round" ? 420 : 150,
                      );
                      q.x = Math.min(q.x, 1000 - q.width);
                      q.y = Math.min(q.y, 680 - q.height);
                    }
                  });
                }}
              >
                <input required name="label" defaultValue={t.label} />
                {!!t.seatCount && (
                  <input
                    type="number"
                    min={t.seatCount === 1 ? 1 : 2}
                    max="12"
                    name="count"
                    defaultValue={t.seatCount}
                  />
                )}
                <button>Save</button>
                <button
                  type="button"
                  onClick={() => change((a) => a.tables.splice(index, 1))}
                >
                  Remove
                </button>
              </form>
            )}
            {panel === "Edit person" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  let data = Object.fromEntries(new FormData(e.currentTarget));
                  change((a) => Object.assign(a.people[index], data));
                }}
              >
                {(["name", "group", "notes"] as const).map((v) => (
                  <input
                    required={v === "name"}
                    key={v}
                    name={v}
                    placeholder={v}
                    defaultValue={c.people[index][v]}
                  />
                ))}
                <select name="tag" defaultValue={c.people[index].tag}>
                  {["none", "front-row", "vip", "dietary"].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
                <button>Save</button>
                <button
                  type="button"
                  onClick={() =>
                    change((a) =>
                      a.tables.forEach(
                        (t) =>
                          (t.seatAssignments = t.seatAssignments.map((id) =>
                            id === a.people[index].id ? null : id,
                          )),
                      ),
                    )
                  }
                >
                  Unseat
                </button>
              </form>
            )}
            {panel === "Charts" && (
              <>
                <input
                  aria-label="Chart title"
                  value={c.title}
                  onChange={(e) => set({ ...c, title: e.target.value })}
                />
                <button
                  disabled={saved.length >= 5}
                  onClick={() =>
                    commit({
                      ...c,
                      id: crypto.randomUUID(),
                      title: c.title + " copy",
                    })
                  }
                >
                  Save a copy
                </button>
                {saved.map((a) => (
                  <div key={a.id}>
                    <button onClick={() => commit(a)}>{a.title}</button>
                    {a.id !== c.id && (
                      <button
                        onClick={() => {
                          let list = saved.filter((x) => x !== a);
                          B(list);
                          localStorage.setItem("charts", JSON.stringify(list));
                          E("");
                        }}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                ))}
              </>
            )}
            {panel === "Export" && (
              <>
                <button
                  onClick={() => {
                    event("result_download", { format: "pdf" });
                    window.print();
                  }}
                >
                  Print / Save PDF
                </button>
                <button onClick={png}>Download PNG</button>
                <button onClick={() => download(new Blob([csv(c)]), "csv")}>
                  Download CSV
                </button>
                <button
                  onClick={() =>
                    download(new Blob([JSON.stringify(c)]), "json")
                  }
                >
                  Save JSON
                </button>
                Load JSON
                <input
                  type="file"
                  accept=".json"
                  onChange={async (e) => {
                    try {
                      let a = JSON.parse(await e.target.files![0].text());
                      if (
                        typeof a.title !== "string" ||
                        !["wedding", "classroom"].includes(a.mode) ||
                        !Array.isArray(a.constraints) ||
                        a.canvasHeight !== 680 ||
                        !a.people.every(
                          (p: Person) =>
                            typeof p.id === "string" &&
                            [p.group, p.notes, p.tag].every(
                              (v) => v == null || typeof v === "string",
                            ),
                        ) ||
                        !a.tables.every(
                          (t: Table) =>
                            [t.width, t.height, t.x, t.y].every(
                              Number.isFinite,
                            ) &&
                            t.seatCount === t.seatAssignments.length &&
                            typeof t.shape === "string",
                        )
                      )
                        throw Error();
                      csv(a);
                      violations(a);
                      if (
                        a.canvasWidth !== 1000 ||
                        !a.tables.every(
                          (q: Table) =>
                            Array.isArray(q.seatAssignments) &&
                            typeof q.label === "string",
                        ) ||
                        !a.people.every(
                          (p: Person) => typeof p.name === "string",
                        )
                      )
                        throw Error();
                      commit({ ...a, id: c.id });
                    } catch {
                      event("tool_error");
                      alert("Invalid chart file");
                    }
                  }}
                />
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
