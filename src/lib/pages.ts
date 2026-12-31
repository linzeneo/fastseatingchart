export const pages = [
  [
    "",
    "Free Seating Chart Maker",
    "Plan a classroom or reception, drag seats into place and print your chart. No sign-up required.",
    0,
    "Start with a sample, then replace the roster. Choose a layout with enough seats before you auto-assign names.",
  ],
  [
    "classroom-seating-chart-maker",
    "Classroom Seating Chart Generator",
    "Organize student desks in rows, pairs or groups. Keep distractions apart and prioritize front-row seats.",
    0,
    "Tag students who need a clear view as front-row. Shuffle, then walk the aisles to check sightlines from the outer desks.",
  ],
  [
    "wedding-seating-chart-maker",
    "Wedding Seating Chart Maker",
    "Plan your reception with round tables, a head table and guest seating rules.",
    7,
    "Reserve the head table for your wedding party. Use Keep together for partners and check the final arrangement with both families.",
  ],
  [
    "random-seating-chart-generator",
    "Random Seating Chart Generator",
    "Shuffle student seats in one click and check keep-apart rules before printing.",
    0,
    "Add the pairs who need space before shuffling. Keep a copy of the previous chart so you can compare who moved.",
  ],
  ...[
    [
      "classroom-rows",
      "Classroom Rows",
      "Face 24 individual desks toward the board with clear aisles between columns.",
      0,
      "Move the board to match your room. Assign front-row tags before shuffling and check the last row for glare.",
    ],
    [
      "classroom-group-pods",
      "Classroom Group Pods",
      "Arrange six groups of four for small-group projects and collaborative learning.",
      2,
      "Choose one facilitator per pod. Place partners together, then leave enough space to circulate between groups.",
    ],
    [
      "classroom-u-shape",
      "U-Shape Classroom",
      "Bring 20 students into a seminar layout with an open center for demonstrations.",
      3,
      "Keep the opening clear for your presenter. Check that the two end desks can see both the board and the opposite side.",
    ],
    [
      "classroom-partner-pairs",
      "Classroom Partner Pairs",
      "Build twelve two-person stations for lab partners, peer review or shared devices.",
      1,
      "Add a Keep together rule for each lab pair. Put stations that need power near outlets and keep cables away from aisles.",
    ],
    [
      "wedding-round-tables",
      "Wedding Round Tables",
      "Seat 48 guests at six round tables with eight places at each.",
      5,
      "Start with a familiar pair at each table. Place guests who prefer conversation away from speakers and the dance floor.",
    ],
    [
      "wedding-long-banquet-tables",
      "Long Banquet Tables",
      "Plan four long reception tables with six guests on each side.",
      6,
      "Seat friends across from one another as well as side by side. Leave room at the ends for servers to turn.",
    ],
    [
      "wedding-head-table",
      "Wedding Head Table",
      "Arrange an eight-seat head table and six rounds for a 56-person reception.",
      7,
      "Confirm whether attendants will bring partners. For a sweetheart arrangement reduce the head table to two seats and rename it.",
    ],
    [
      "dinner-party",
      "Dinner Party",
      "Set four tables for an intimate dinner with up to 32 guests.",
      8,
      "Mix returning friends and newcomers. Add dietary notes privately, then share the room map without the notes.",
    ],
    [
      "conference-banquet",
      "Conference Banquet",
      "Plan networking tables for delegates, presenters and sponsors.",
      5,
      "Use the group field for organizations. Split colleagues across tables with Keep apart rules to encourage introductions.",
    ],
    [
      "family-reunion",
      "Family Reunion",
      "Bring multiple generations together around six family tables.",
      5,
      "Seat caregivers with children and keep easy routes to exits. Include the family branch after each name for your CSV list.",
    ],
  ].map(([s, h, d, k, t]) => [
    "templates/" + s + "-seating-chart",
    h + " Seating Chart",
    d,
    k,
    t,
  ]),
  [
    "about",
    "About FastSeatingChart",
    "FastSeatingChart helps teachers and hosts plan seats without creating an account.",
    -1,
    "We built a drag-and-drop planner for changing rosters and last-minute replies. The sample names are fictional. Your edits stay in the current browser profile.",
  ],
  [
    "contact",
    "Contact FastSeatingChart",
    "Send support questions and room template suggestions to hello@fastseatingchart.com.",
    -1,
    "Include your device, browser, layout and the steps that led to the issue. Replace real names with examples and omit private notes. For a new template, include the number and shape of tables.",
  ],
  [
    "privacy-policy",
    "Privacy Policy",
    "Guest lists, student names and notes are processed locally in your browser.",
    -1,
    "Your FastSeatingChart files remain in localStorage until you delete them or clear site data. Anyone sharing that profile may see them. Downloads are your responsibility. Check school FERPA policies before use. We do not upload rosters. Hosting may log page requests and IP addresses. Campaign parameters are kept in sessionStorage. If configured and accepted, Google Analytics 4 may use measurement cookies. Microsoft Clarity and Google AdSense may use replay and advertising cookies on informational pages only. Choose Essential Only to decline or clear site data to reset your choice after backing up charts.",
  ],
  [
    "terms",
    "Terms of Use",
    "Use FastSeatingChart for your own classroom, meeting or celebration.",
    -1,
    "Use only information you have permission to handle. Check seating, accessibility and venue capacity yourself. The planner is provided as available without guarantees of storage or accuracy. Keep backups before clearing browser data.",
  ],
] as [string, string, string, number, string][];
export function meta(i: number) {
  let [s, h, d] = pages[i],
    title =
      [
        "Free Seating Chart Maker Without Sign-Up | FastSeatingChart",
        "Classroom Seating Chart Generator | FastSeatingChart",
        "Free Wedding Reception Seating Chart Maker | FastSeatingChart",
        "Random Seating Chart Generator for Teachers | FastSeatingChart",
      ][i] ??
      (i === 14
        ? "About FastSeatingChart | Classroom and Event Planning"
        : i === 15
          ? "Contact FastSeatingChart | Support and Template Ideas"
          : h);
  for (const suffix of [
    " | FastSeatingChart",
    " — Free Online Planner",
    " for Classrooms and Events",
    " | Seating Chart Maker",
    " — Browser Privacy and Support",
  ])
    if (title.length < 48 && title.length + suffix.length <= 62)
      title += suffix;
  if (title.length < 48) title += " Online";
  let description =
    d +
    (d.length < 96
      ? " Create, edit and print seating plans locally in your browser."
      : " No account is needed to use the planner.");
  if (description.length < 120) description += " No sign-up needed.";
  return {
    title,
    description,
    alternates: { canonical: "https://fastseatingchart.com/" + s },
    openGraph: {
      siteName: "FastSeatingChart",
      url: "https://fastseatingchart.com/" + s,
      images: ["https://fastseatingchart.com/og-image.svg"],
    },
  };
}
