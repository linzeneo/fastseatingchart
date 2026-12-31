type Guide = {
  heading: string;
  plan: string;
  check: string;
  workflow: string;
  steps: string[];
  privacy: string;
  faq: string[][];
};
export const guides: Record<string, Guide> = {};
function add(path: string, body: string) {
  const [
    heading,
    plan,
    check,
    workflow,
    roster,
    rules,
    output,
    privacy,
    ...qa
  ] = body.trim().split("\n");
  guides[path] = {
    heading,
    plan,
    check,
    workflow,
    steps: [roster, rules, output],
    privacy,
    faq: qa.map((line) => line.split("|")),
  };
}
add(
  "",
  `
Choose a room arrangement that fits the day
Picture the first five minutes after everyone arrives. Students may need to collect supplies before sitting down. Wedding guests may pause at an entrance sign to look for their table. Mark that destination first and leave space for the next person to pass. Then place the board or stage where people can see it from both ends of the room.
Start with the smallest arrangement that accommodates your confirmed list and any seats you deliberately want to hold. Four rows of six make a board easy to face. Six groups of four give the same class shared work surfaces. For a reception, six rounds seat 48 and leave several ways to reach each table. Walk the proposed route with chairs pulled out before committing to the plan.
Build your first working chart
Choose Classroom or Wedding / Event. Open Clear & paste your own list, enter one name per line and choose Replace & Auto-Seat. Add a comma and a class section or family name when you want that information in the roster.
Use Add rule for one pair at a time. Choose Keep apart for distracting neighbors or Keep together for people sharing a table. Run Smart Shuffle, read the status and swap individual seats by clicking them in succession.
Open Export and choose Print / Save PDF. Preview landscape orientation and check the alphabetical list after the map. Download PNG instead when the person setting up furniture needs a single image with names.
The planner keeps rosters in this browser without uploading names to a server. Follow your school’s FERPA procedures for student records and keep private guest lists off shared devices. Store exported files with the same care as the original list.
What if two people have identical names?|Add a last initial or a short distinguishing label before importing. Check that the difference is visible on the printed seat as well as in the sidebar.
Can I work from a phone?|Use Zoom + to enlarge the room, scroll inside the map and tap two places to exchange them. Return to Fit to review the whole arrangement.
How do I preserve two alternatives?|Open the chart title, save a copy and give the second version a descriptive name before moving furniture. Compare exported maps side by side.
What happens if my browser data is cleared?|Local slots can disappear. Save JSON to a private folder before resetting the browser and use Load JSON to restore the editable arrangement.
Can I start without a spreadsheet?|Yes. A plain list copied from a text editor works. Leave out numbering unless you want those numbers printed with each name.
Will a seat change move the desk?|Click the name badge to select a seat. Drag the surrounding desk label when you want the entire piece of furniture to move.
Does a guest need an account to see the map?|Send a downloaded image through your usual private channel. The recipient can view the file without opening the planner or creating an account.
Can I take back an accidental shuffle?|Use Undo while the chart is still open. The recent history holds twenty changes, so save a backup before a long editing session.
`,
);
add(
  "classroom-seating-chart-maker",
  `
Match desks to the way you teach
Sketch the route you take while checking independent work. If you can reach every student only by squeezing behind chairs, shift a desk toward the wall or split a long row into two banks. Check the door swing, the pencil sharpener queue and the route from an accessible desk to the board. A clear path on the diagram still needs a walk through the actual classroom.
Choose rows for frequent demonstrations, pairs for shared equipment or pods for sustained group projects. Each starts with 24 places. A seminar arrangement trades four of those seats for a central discussion space. For a class of 25 to 30, start with five groups of six and verify that everyone can turn to see instructions without moving a table.
Prepare the chart before the bell
Paste your class register through Clear & paste your own list. Put each student on a separate line and append a comma and section if you teach mixed groups. Replace the sample and compare the roster total with today’s enrollment.
Edit a student to apply the front-row tag when appropriate. Choose Keep apart for neighbors who need space and Keep together for partners at a shared desk. Run Smart Shuffle, then check actual distance from the board and adjust by hand.
Select Print / Save PDF under Export and preview the landscape map from the teacher’s position. Put the alphabetical roster in your substitute folder. Use a PNG of the map for a brief arrival slide if school policy permits.
Student names stay in browser storage with no server upload. For FERPA-conscious use, follow district rules about approved devices, public projection and retention. Leave accommodation reasons out of names and printed materials.
How can I keep a clear view for a particular student?|Check the seat from sitting height while the projector is on. A front-row preference cannot detect glare, a tall monitor or the position of a teaching assistant.
Can I use one room for several periods?|Save a separate copy under the chart title for each period before replacing names. Keep the same board and furniture positions so students can locate desks consistently.
Why is a partner rule still unresolved in rows?|Each row desk seats one student. Switch to pairs or pods so both students can share a table, then run the assignment again.
What should I review after the first lesson?|Note where bags block movement and where students have to twist to follow explanations. Change one cluster at a time so you can judge whether the adjustment helped.
`,
);
add(
  "wedding-seating-chart-maker",
  `
Turn the RSVP list into a reception plan
Begin with the tables the venue can actually supply. The opening arrangement places eight people at the head table and 48 more around six rounds. Count the couple and their attendants once, including anyone who will eat at the head table only after the speeches. If the wedding party prefers to sit among friends, six rounds alone may be enough for a smaller reception.
Walk from the main entrance to the couple’s seats and then to the dance floor. Look for chairs likely to block a photographer during speeches or a server carrying plates. A round table gives guests several conversation partners, while long tables can make a narrow hall easier to arrange. Ask the venue to confirm chair clearance with its actual linen and place settings.
Work from confirmed replies to escort cards
Paste one guest per line, including named companions and children who need chairs. Add a comma and a household label such as Chen family. Choose Replace & Auto-Seat and reconcile the seated total with the meal count.
Create Keep together rules for partners who want to share a table. Use Keep apart for sensitive pairings, then run Smart Shuffle. Move the couple and attendants to the intended places manually and review every rule again after those swaps.
Rename tables to match the signs going to the printer. Export a landscape PDF with the alphabetical list for the welcome team and download a PNG for the coordinator. Check the spelling of both surnames on each escort card against the latest version.
Private RSVP data stays in your browser without a server upload. Use a personal browser profile and share only the map with vendors who need positions. CSV files can contain notes and group details.
Where should I seat guests who know nobody else?|Choose a welcoming couple with a shared interest and introduce them before dinner. Putting every solo traveler together can leave an entire table without a conversation starter.
Does a household label guarantee a shared table?|The group field helps organize the list. Add explicit rules for essential pairings and inspect larger families after assignment because one table may lack space.
How should I handle a late cancellation?|Unseat the guest and update the original RSVP record. Check whether a remaining companion now needs a familiar neighbor before sending revised numbers to catering.
Can we keep our sweetheart table separate?|Reduce the head table to two seats, change its label and place both partners there. Recount the remaining guests before distributing the displaced attendants among the rounds.
`,
);
add(
  "random-seating-chart-generator",
  `
Reshuffle seats without losing track of exceptions
Decide what should change before pressing Smart Shuffle. For a weekly rotation you may want fresh neighbors, while a new lab unit may require established partners to stay together. Save the current arrangement under a separate title so you can compare the result with last week’s chart. Random assignment can repeat an old seat or neighbor by chance.
The 24 individual desks work well when students need distance for a quiz. Choose partner pairs when two students share equipment, or pods when the whole group needs a common surface. Check the corners of the room for obstructions before relying on the result. The generator sees desk positions and rules but cannot see a blocked sightline or a projector cable across an aisle.
Run a rotation you can explain
Open Clear & paste your own list and paste the current register, one name on each line. Remove withdrawn students first. If you want a broad mix across sections, check where any imported group labels place classmates after the draw.
Add Keep apart rules for specific neighbors and Keep together rules only where a shared table exists. Mark front-row preferences, run Smart Shuffle once and read the status. Review unseated names before judging whether the visible pairs meet your goal.
Compare the new map with the saved version. Make targeted two-seat swaps for repeated placements and check the status again. Download PNG for a temporary display or print the landscape PDF and date the roster for a substitute.
The draw runs locally and student names never upload to a server. Follow school FERPA procedures when keeping historical charts. Delete expired downloads from shared folders and avoid recording reasons for separation in the visible labels.
Is every shuffle guaranteed to produce a new neighbor?|No. The generator rearranges the current roster and checks the current rules. It does not look through previous weeks to exclude every pairing that occurred before.
What if I want to fill only empty desks?|Choose Auto-assign. It starts with the students who lack places. Rule repair can still move people, so check any assignment that must remain fixed.
Why does the same warning survive several draws?|Check whether requirements contradict each other or demand more places than a table offers. A pair cannot sit together at separate single desks, regardless of the number of attempts.
How do I make the process feel fair?|Announce the criteria before drawing, review necessary adjustments privately and publish one final map. Keep a simple rotation record if access to particular equipment must be shared over time.
`,
);
add(
  "templates/classroom-rows-seating-chart",
  `
Build four rows with clear views of the board
Start with six desks across and four rows deep. Stand at the whiteboard and identify the furthest corner from your usual writing position. Sit there and check whether the bottom line of the board is visible past a student in front. Moving alternate rows sideways a little can open a sightline without sacrificing a place.
Try walking down the middle with a stack of papers. If you have to turn sideways, group the desks into two banks of three and leave the widest gap in the center. Check the outside aisles with backpacks in their usual spots. Rows support quiet written work and quick demonstrations, though students at opposite ends have little opportunity to collaborate without turning their chairs.
Number desks before assigning students
Choose Clear & paste your own list and enter each student on a new line. Use short recognizable names so the labels remain easy to read from the doorway. Replace the list and confirm there are enough individual desks for everyone.
Tag students who need the front row and add Keep apart for pairs who need distance. Smart Shuffle checks neighboring single desks. A Keep together request needs a shared table, so switch to partner pairs if a teaching activity requires that arrangement.
Check the farthest row again once names are in place. Print a landscape PDF from Export and mark the entrance on your working copy. Download PNG for the classroom display with the whiteboard at the same end students see on arrival.
No roster is uploaded to a server. This browser keeps your edits locally. Follow school FERPA guidance before displaying a seating map and use an approved device for any saved alphabetical lists.
Which desk should be number one?|Pick a consistent reference point such as the window end of the front row. Rename labels if needed and tell students which way the numbers run before they enter.
What if only 22 students are attending?|Keep two spare positions in different parts of the room. They give you options for a visitor or a temporary move without requiring a complete reshuffle.
Can rows work for a short discussion?|Ask students to turn to the person immediately beside them. If the task needs shared materials for most of the period, prepare a separate pairs chart.
How do I check the back row during independent work?|Plan a return route along an outside aisle. Make sure you can stop beside a desk to answer a question while another person passes behind you.
`,
);
add(
  "templates/classroom-group-pods-seating-chart",
  `
Give each group of four a job and a clear aisle
Six pods seat 24 students. Picture four roles around each table: reader, recorder, materials lead and reporter. Put the materials lead nearest the supply route so collecting a tray does not interrupt the other three. Rotate those jobs between lessons while keeping the physical tables in place.
Walk a figure eight around the two rows of pods. At each turn, check whether you can see the work in the middle of the table and reach a raised hand without leaning over another student. Leave a gap beside the board for demonstrations. Groups of four give each student more speaking time than groups of six, but they also require another set of supplies for each extra team.
Assemble six working teams
Paste the register through Clear & paste your own list, using one line per student. Add a comma and a project label only if those teams already exist. Choose Replace & Auto-Seat and check the total before deciding which pods should have a spare seat.
Use Keep together for the two students sharing a project file and Keep apart for a combination that needs a different work space. Run Smart Shuffle. Read each table aloud privately to check that every team includes someone familiar with the activity.
Rename the tables to match the colored trays or station signs. Print a landscape PDF with the team roster for your clipboard. Download PNG to project the group map while students gather materials and take their places.
The project list remains in local browser storage with zero server upload. Follow FERPA procedures for your school and keep private learning assessments out of group labels, especially when showing teams on screen.
How should I arrange 23 students?|Leave one team of three and combine the reporter and reader roles there. Check that its materials still include enough copies if a classmate returns.
Where should students face during instructions?|Ask everyone to swivel toward the board before you begin. Test that motion with occupied chairs so neighboring pods have space to turn at the same time.
Can I rotate activities without changing teams?|Keep the student names together and move the activity trays between pods. A numbered route on the teacher copy helps volunteers deliver the right materials each round.
What if a fifth student joins a full group?|Check the physical table before increasing its seat count. If the work surface is crowded, redistribute students into smaller groups or try the larger six-seat option.
`,
);
add(
  "templates/classroom-u-shape-seating-chart",
  `
Keep the center open for a twenty-person seminar
The two side arms hold seven desks each, with six more across the base. Position the opening toward the board so a presenter can enter from the front without crossing behind seated students. Place a demonstration object in the center and check it from the two inner corners, where other desks are most likely to block the view.
Decide whether students will mostly look at each other or at projected material. The U lets a speaker see listeners across the room and makes turn taking easier to observe. Long slide presentations can leave people on the arms looking sideways for too long. Keep a rows version available for those sessions and preserve a route behind the base for quiet entry.
Plan the speaking order and the seats
Paste each participant on a separate line and use a comma to add an optional discussion role. Check that the roster contains at most twenty names before assigning. For a larger class, plan a second discussion group or choose another layout.
Set Keep apart for people who need space during individual preparation. Use Smart Shuffle to generate a starting order, then inspect the two corners. If partners must share a writing surface under Keep together, choose a layout with shared desks instead.
Trace the opening round from one end of the U to the other. Export a landscape PDF for the discussion leader and mark the first speaker on that copy. A PNG displayed at the entrance can help participants find the correct arm.
Seminar names stay in this browser without server uploads. Use the school’s FERPA handling procedures for attendance records and keep individual participation observations separate from the seating map everyone sees.
Which seat works best for the facilitator?|Choose an end near the opening if you need to move frequently to the board. Sitting midway along an arm can encourage students to address each other directly.
Should the two ends point inward?|Try adjusting the spacing near the opening before moving the arms closer. Leave enough space for a presenter to approach the board with demonstration materials.
How can a late arrival join quietly?|Keep a place near the entrance end available when practical. Show the route around the outside so the student can sit down without crossing the discussion area.
Can the center hold an extra row?|An interior row interrupts the direct views that make the seminar work. Consider rotating observers into the discussion or switching to pods if all participants need permanent seats.
`,
);
add(
  "templates/classroom-partner-pairs-seating-chart",
  `
Set up twelve shared workstations
Arrange three pairs across each of four rows. Decide where the shared item belongs before seating anyone. A laptop usually needs a central position where both partners can read the screen, while a microscope may work better near the side where a student can stand. Test the handover with two chairs pulled up to the desk.
Leave the main passage beside the ends of the pairs. Try carrying a supply bin from the storage cabinet to the furthest station and back. Move any station that forces you to reach across cables or pass through the space between partners. Pairs give each learner frequent turns with equipment, but a four-person pod may suit an activity that needs several simultaneous roles.
Pair students and label the equipment
Paste the class register one student per line. Keep both members of a pair as separate entries so you can track attendance and switch places later. Replace the sample names and compare the number of pairs with the available devices.
Choose Add rule and Keep together for assigned partners. Use Keep apart to prevent a specific match among the remaining students. Run Smart Shuffle and check each station for the intended combination before assigning a device number to its label.
Open Export to print a landscape PDF and use the alphabetical page to check equipment returns. Download PNG for an arrival screen that shows which station to visit. Recheck the map after any last-minute partner exchanges.
This browser stores the pairings without uploading student records to a server. Follow FERPA procedures and avoid including login information, passwords or private support arrangements in station names or downloadable notes.
What can I do with an odd class size?|Give one student an independent station with a planned check-in, or arrange a supervised trio at a larger table. Confirm that everyone gets a turn using the equipment.
Can I exchange left and right roles?|Click the two names at the same pair to swap their positions. This keeps the shared table intact while making the change visible on your next printout.
Why is a student assigned two incompatible partners?|Review rules involving that student. A two-seat station has room for just one partner, so remove an outdated pairing before trying another shuffle.
How should I plan for a broken device?|Move the affected pair to an unused working station or rotate them through a paper task. Update the table labels so students can identify the unavailable device.
`,
);
add(
  "templates/wedding-round-tables-seating-chart",
  `
Balance six circles of eight guests
Think about who will be talking across each centerpiece once dinner begins. At an eight-person round, the people immediately beside a guest are usually easier to hear than the person directly opposite. Give each newcomer a familiar neighbor or someone likely to introduce them. Spread confident hosts around the room instead of seating all of them at the same table.
Ask the venue to set one sample round with chairs, chargers and flowers. Sit down and look across it toward the couple. Move tall decorations if they hide faces during toasts. Walk between two occupied tables with a tray to judge spacing. Rounds let guests approach from several directions, though a long banquet arrangement may leave more continuous floor space in a narrow room.
Allocate the circles before ordering place cards
Paste one confirmed guest per line with an optional comma and family label. Replace the sample and divide the count by six. For 45 guests, three tables of eight and three of seven provide a more even starting point than leaving one small group.
Use Keep together for couples sharing a round and Keep apart for guests better served at different circles. Run Smart Shuffle. Check the two neighbors beside each guest and swap places within the table when someone would benefit from a familiar introduction.
Name the rounds to match the physical signs. Choose Print / Save PDF for a landscape room plan and an alphabetical lookup list. Download PNG for the setup crew and mark the entrance on their working copy to prevent a reversed arrangement.
Private names and household details stay in local browser storage without server upload. Keep your master JSON backup private and use only the final seating image when a supplier needs the table positions.
Can several rounds hold fewer than eight?|Yes. Edit each table separately and reduce its count before final assignment. Check the unseated total afterward because removing places may displace guests.
Where should I put the quietest group?|Look for a round away from the speakers, kitchen doors and bar queue. Visit during a sound check if anyone has particular concerns about hearing conversation.
How do I reserve space for a high chair?|Confirm its footprint with the venue and count the child in the roster. Choose a position beside a caregiver where the chair will stay outside the service route.
Does table numbering need to run clockwise?|Choose the sequence guests can follow from the welcome sign. A simple sweep from the nearest circle to the furthest is often easier than an order visible only from above.
`,
);
add(
  "templates/wedding-long-banquet-tables-seating-chart",
  `
Plan four long tables with six seats per side
Start at the end where servers enter the room. Imagine carrying a tray down the length of the first table, turning at the far end and returning along the next aisle. Leave space for that turn even when someone has pushed a chair back. Ask the venue whether the table legs or joins between sections prevent a chair from sitting at any intended place.
A long table creates several small conversations along its length. Most people will talk to the guests on either side and directly opposite. Break up long runs of one household when a newcomer would otherwise sit at the end alone. Compared with rounds, these tables create strong visual lines for decorations but can require a longer walk to reach the opposite side.
Map the two sides of each table
Paste the confirmed names individually, adding a comma and a party label for households traveling together. Check the list against the 48 available places. Give each table a distinct label that staff can read from either end of the aisle.
Set Keep together for parties that should share a table and Keep apart for guests who need different tables. After Smart Shuffle, manually arrange the six facing pairs. A shared table still leaves many possible distances between two guests.
Choose a fixed landmark such as the stage to identify the first seat. Print the landscape PDF and annotate that end for staff laying out cards. Download PNG so the florist can see where breaks in the centerpiece should leave room for conversation.
The guest list is stored in your browser with no server upload. Keep the private working file with the planning team. A seating image reveals names, so use a blank furniture plan for suppliers who only need dimensions.
Should partners sit opposite or beside each other?|Across the table works well when the centerpiece is low and the surface narrow. Adjacent places make quieter conversation easier in a loud reception hall.
Can I seat someone at the short end?|The preset shows six on each long side. Confirm the extra position with the venue and reflect it separately in staff instructions before counting it as available.
What helps guests find the correct side?|Put the same table sign at both ends and add a recognizable landmark to the welcome map. Check it from the direction guests will actually approach.
How do I handle a gap near a table join?|Move the affected place setting after checking legroom. Redistribute neighboring chairs along that side and ask staff to repeat the adjustment during final setup.
`,
);
add(
  "templates/wedding-head-table-seating-chart",
  `
Frame the head table and keep the couple in view
Count the seats at the front separately from the six guest rounds. The default gives the wedding party eight places and leaves 48 for the rest of the reception. Write down exactly who belongs at the front before promising places to partners. A two-person sweetheart table can simplify that decision, although it reduces the total capacity to 50 unless you add more seating.
Use the center of the head table as a reference point. Stand beside each of the rear rounds and look toward that point. Check the effect of tall flowers, lighting stands and guests waiting near the dance floor. Leave a clear route for the couple to enter and a separate place for anyone giving a toast to stand without blocking the photographer.
Confirm the front eight and seat the room
Paste each person once, including both newlyweds, using a comma and Wedding party where helpful. Replace the guest list and check the count against both the meal order and the chairs available at the front.
Add Keep together for partners sharing a table and Keep apart for guests who need different rounds. Run Smart Shuffle before placing the couple manually. Click two seats to exchange positions and continue until the intended eight appear at the head table.
Review the diagram with the venue because the preset shows two facing rows of four. Print a landscape PDF for the coordinator and mark any one-sided service arrangement on that copy. Download PNG for the person setting out the guest rounds.
Your private seating decisions stay in the browser without uploading names to a server. Share only the current map with the wedding party and keep the editable JSON file with the couple or coordinator.
Does the head table automatically fill with VIP guests?|No. Check the front positions yourself after each shuffle. A VIP tag helps you identify someone in the working record but does not reserve a particular chair.
Can the parents sit at their own rounds?|Yes. Give each household a table with relatives or close friends and verify that both groups have an unobstructed view of the couple during speeches.
What changes when we choose a sweetheart table?|Edit the front label and reduce the count to two. Find places for the six displaced guests before confirming that the revised plan still fits the room.
How can the couple leave easily for their first dance?|Trace the route from both chairs to the floor. Ask the venue to check the space behind seated attendants and move any decorative stands along the route.
`,
);
add(
  "templates/dinner-party-seating-chart",
  `
Arrange four dinner tables around the conversation
A party of 32 fills four tables of eight. For a smaller evening, decide how many separate conversations you want before removing furniture. Twenty people could sit at two tables of seven and one of six, or at four tables of five. Choose the smaller groups when guests are meeting for the first time and you have enough hosts to welcome each table.
Walk from the kitchen to the seat furthest from the serving area. Look for doors that swing into chairs and places where a guest getting up could block someone carrying a hot dish. Try passing a serving bowl across a fully set table. If everyone has to lean over glasses, provide a second bowl or leave space for a serving station nearby.
Seat hosts first in your final review
Paste each diner on a separate line and add a comma and a short circle of friends if useful. Include the hosts in your count when they will eat with everyone else. Edit the table sizes to match the chairs you own.
Create Keep together rules for companions who prefer to stay close and Keep apart for guests you want at separate tables. Run Smart Shuffle. Move a host to each group and give newcomers a neighbor who can draw them into conversation.
Choose Print / Save PDF and check the landscape preview beside your actual dining area. Use the alphabetical page to tick off arrivals. Download a PNG to send privately to a cohost before writing place cards by hand.
Your dinner list stays in local browser storage and names never upload to a server. Keep dietary details in a private record. Check every column before sharing a CSV because it includes notes as well as seat numbers.
Where should the person serving dinner sit?|Choose an end close to the kitchen with a clear way out. Make sure a chair can slide back without requiring the guest behind it to stand.
Should I mix established friends and new arrivals?|Try seating each newcomer beside one familiar person and opposite someone who shares an interest. A short introduction when they arrive helps that arrangement work naturally.
How do I accommodate a surprise guest?|Check the spare chairs and place settings first. Increase a table’s seat count only where the extra diner has elbow room, then review the neighboring places.
Can I change the arrangement for dessert?|Save a second copy before making swaps. Keep a few hosts in place and move selected guests so each table has somebody ready to restart the conversation.
`,
);
add(
  "templates/conference-banquet-seating-chart",
  `
Turn six banquet tables into networking groups
Decide what a useful introduction looks like for this event. A delegate seeking technical advice may benefit from an experienced practitioner nearby, while sponsors may want to meet people outside their usual accounts. Assign one person at each round to welcome arrivals and start introductions. Six rounds of eight leave 42 delegate places once those six hosts are counted.
Check the projection screen from the chairs facing away from the stage. Guests should be able to turn without backing into a service aisle. Reserve a direct path between the presenter’s seat and the microphone. Rounds suit conversation over dinner, while rows usually work better when people will spend most of the session taking notes from a screen.
Reconcile registration with the dinner list
Paste one attendee per line followed by a comma and organization. Remove anyone registered for the daytime sessions only. Add speakers, interpreters and staff who will dine, then compare the result with the catering guarantee and the available 48 seats.
Choose Keep apart for specific colleagues you want to introduce to different groups. Use Keep together for a delegate and an interpreter. Run Smart Shuffle and inspect the organization mix at every round because group labels can cluster colleagues together.
Number the tables in the order attendees encounter them from registration. Export the landscape PDF and put the alphabetical page at the check-in desk. Download PNG for a private staff briefing and agree on who will record changes after doors open.
The browser holds registration names locally without a server upload. Respect attendee sharing preferences and remove internal notes from any version circulated to sponsors. Keep a separate public diagram with just the table numbers when appropriate.
How can I distribute six moderators evenly?|After the draw, swap moderators into separate rounds and check their positions again following any later changes. Put their table numbers on the staff briefing sheet.
What if an entire sponsor team must stay together?|Compare its size with the eight available places. Assign the group manually to one round and check whether there is still room for the promised guest introductions.
Where should a speaker sit before a short presentation?|Choose a chair near the aisle leading directly to the lectern. Rehearse the walk with the room set for dinner and check where the microphone will be handed over.
How should walk-ins be handled at registration?|Keep a current count of genuinely empty places by round. Have one staff member assign those seats and update the master list before issuing a table number.
`,
);
add(
  "templates/family-reunion-seating-chart",
  `
Bring generations together across six family tables
Start with the people who will help relatives find their places. Put a familiar face at each of the six rounds and give that person a short list of introductions to make. For a gathering of 48, each host can welcome seven others. A mix of generations can bring family stories to life, especially when younger guests know whom to ask about a photograph.
Walk from the drop-off point to the dining area and on to the restrooms. Check for tight turns, steps and chairs that extend into the route when occupied. Leave room beside a guest who needs assistance for someone they know well. Rounds encourage conversation across branches of the family, while a long table can keep a larger household in one continuous group.
Check households against individual places
Paste each relative on a separate line, including children who need a place. Add a comma and the family branch to distinguish households. Use recognizable initials or nicknames in the name field when cousins share both a first and last name.
Use Keep together for caregivers and children or relatives who travel as a pair. Choose Keep apart for guests who prefer separate tables. Run Smart Shuffle, then inspect each circle for a familiar connection and verify the shortest routes by hand.
Rename tables after family landmarks and put the same names on signs. Print a landscape PDF with an alphabetical roster for the welcome volunteers. Download PNG for relatives helping with setup and confirm which version everyone is using before the doors open.
The reunion list stays in your browser without a server upload. Keep family circumstances out of the public labels and send the map privately. Store the JSON backup somewhere only the organizers can access.
How can we mix family branches without isolating anyone?|Move two familiar relatives together to a table with another branch. Ask a host to introduce them through a shared memory or a connection to the same hometown.
What if one household has ten people?|Split it between nearby rounds and keep each child with an adult who knows them. Check that the two groups can visit without crossing the busiest serving route.
Should we arrange a separate children’s table?|Discuss supervision with caregivers before making that choice. Seating children near trusted adults at several tables can make meals easier when ages and routines vary.
How can we plan for uncertain travel arrangements?|Save a second chart for the smaller attendance estimate. Keep households in roughly the same part of the room so a late change affects as few signs as possible.
`,
);
