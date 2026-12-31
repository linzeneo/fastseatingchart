export type ChartMode = "classroom" | "wedding";
export type Person = {
  id: string;
  name: string;
  group?: string;
  tag?: "front-row" | "vip" | "dietary" | "none";
  notes?: string;
};
export type Constraint = {
  id: string;
  type: "keep-apart" | "keep-together";
  personAId: string;
  personBId: string;
};
export type TableElement = {
  id: string;
  label: string;
  shape:
    | "round"
    | "rect"
    | "desk-pair"
    | "single-desk"
    | "head-table"
    | "stage-board";
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  seatCount: number;
  seatAssignments: (string | null)[];
};
export type SeatingChartState = {
  id: string;
  title: string;
  mode: ChartMode;
  canvasWidth: 1000;
  canvasHeight: 680;
  people: Person[];
  tables: TableElement[];
  constraints: Constraint[];
};
