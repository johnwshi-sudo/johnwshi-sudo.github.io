// ------------------------------------------------------------
// All of the site's text lives here.
//
// Each entry becomes a card on the home page and its own detail page
// (item.html?id=<id>).
//
// id:       short name used in the page link, no spaces
// tagline:  the short line on top of the card (award, event, employer)
// title:    name of the project or experience
// blurb:    1-2 sentences shown on the card
// image:    cover photo, e.g. "images/lab.jpg" ("" shows an empty box)
// facts:    small label/value pairs at the top of the detail page (dates go here)
// links:    buttons on the detail page
// sections: the write-up. Each has a heading `h` and a `body` list where
//           "a string" is a paragraph and { list: [...] } is a bullet list
// gallery:  extra photos at the bottom ({ src, caption })
// video:    optional video file
// models:   optional 3D files (.stl) shown in a viewer
// ------------------------------------------------------------

const STORY = {
  id: "story",
  tagline: "About me",
  title: "Why chemical engineering",
  image: "",
  sections: [
    {
      h: "",
      body: [
        "“When I pour this liquid into this liquid, a solid will form.” My first thought was, no way. Apparently, yes way.",
        "My high school background was all computer science and electrical engineering, until that one reaction. I couldn’t experiment with chemicals at home for safety reasons, so I built an instrument to measure chemistry instead: a prism spectrophotometer that splits light into a spectrum I can read.",
        "When I later spent weeks identifying unknown compounds with a 22-method testing matrix, I kept asking why each substance behaved the way it did, and how its molecules and ions interacted with each reagent. That question is what pulled me toward chemical engineering.",
        "I also studied cancer biology to better understand my mother’s battle with cancer. The most frustrating part was realizing I could learn all of it on paper and still be powerless to help. Thankfully, she is close to beating it, but many families won’t get that outcome. That is why I care so much about pharmaceutical science and research that reaches real patients.",
        "I came to chemistry through one reaction and to engineering through code. Now I’m looking for the places where the two meet, from the lab bench to drug-discovery software.",
      ],
    },
  ],
};

const CONTENT = {
  projects: [
    {
      id: "invest-detroit",
      tagline: "U-M Business+Tech AI Sprint · Client project",
      title: "Underwriting Assistant for Invest Detroit",
      blurb: "Software that turns a borrower’s financial documents into a draft Investment Summary in minutes instead of about 17 days.",
      image: "images/invest-detroit-summary.jpg",
      facts: [
        ["When", "Oct – Nov 2026"],
        ["Client", "Invest Detroit, Credit Department"],
        ["Team", "Student team (PM, business analyst, ML engineer, backend developer)"],
        ["Built with", "Python, FastAPI, Claude, python-docx"],
      ],
      links: [
        { label: "Live demo", url: "https://invest-detroit-underwriting-assistant.rossbusinesstech.here.now/#/" },
        { label: "GitHub", url: "https://github.com/johnwshi-sudo/Invest-Detroit-Software" },
      ],
      sections: [
        {
          h: "The problem",
          body: [
            "Invest Detroit is a Michigan community development lender that fills the financing gaps banks won’t. Before a loan goes to committee, an underwriter re-keys the borrower’s business plan, projections, financial statements and rent rolls into a template by hand, then analyzes it by hand. Each Investment Summary took about 17 days.",
          ],
        },
        {
          h: "What we built",
          body: [
            "An underwriter uploads a borrower’s PDF package and gets back a draft Investment Summary in Invest Detroit’s own format. They review it, edit any input (which recalculates everything), and export it to Word.",
            { list: [
              "Operating highlights, EBITDA, debt service and DSCR",
              "Ratio exhibits, break-even and vacancy sensitivity, sources and uses, rent roll, collateral and LTV",
              "Checks against Invest Detroit’s 2026 credit guidelines, with every exception listed",
              "An industry comparison by NAICS code using IRS Statistics of Income data",
              "A draft term sheet and risk rating",
            ] },
          ],
        },
        {
          h: "The rule that shaped everything",
          body: [
            "Claude reads the documents and code does the math. No number in the memo comes from the AI. Every value it extracts keeps its source document, page and confidence, and the review screen opens the exact page it came from. Anything missing becomes a visible “Underwriter to complete” placeholder instead of a guess. The tool drafts; people decide.",
          ],
        },
        {
          h: "What went wrong and how we fixed it",
          body: [
            { list: [
              "Four of the five sample PDFs Invest Detroit sent were image-only scans with no text layer, and one was rotated 90°. Normal PDF text parsing got nothing out of them, so we switched to having Claude read each page as an image.",
              "Invest Detroit’s own sample memos had spreadsheet errors. A “Net Margin” row repeated Gross Margin, a cash-flow row pointed at the real-estate-tax row, and some labeled percentages didn’t match their math (a “10%” contingency was really 8.8%). Instead of copying those mistakes, the tool computes the correct value and the differences are documented.",
              "Several inputs the memos depend on, like the debt schedule, appraisal and credit reports, weren’t in the documents at all. Rather than let the model fill them in, we made them underwriter inputs on their own tab.",
              "We had to reverse-engineer Invest Detroit’s exact methods, like how they compute EBITDA, debt service and break-even sales, until the tool matched their numbers to the dollar.",
            ] },
          ],
        },
        {
          h: "Testing",
          body: [
            "I generated 580+ fictional borrowers to test the software against an independent answer key. It passed 43,039 of 43,051 checks (99.97%) and caught every planted error, such as flipped signs and duplicate uploads.",
            "Against Invest Detroit’s two sample Investment Summaries, 387 figures were compared. 353 matched exactly, and every other difference was explained by display rounding, an exact solve where the sample used Excel goal-seek, or an error in the sample itself. None were unexplained.",
          ],
        },
      ],
      gallery: [{ src: "images/invest-detroit.jpg", caption: "The upload workspace" }],
    },

    {
      id: "asterion",
      tagline: "JacHacks hackathon · Team of four",
      title: "Asterion: Drug Discovery Software",
      blurb: "A drug-discovery workspace that proposes candidate molecules and shows the evidence and edits behind each one.",
      image: "images/asterion.png",
      facts: [
        ["When", "Sep 2026"],
        ["Event", "JacHacks a2Tech"],
        ["My role", "Team lead"],
        ["Built with", "Jac, RDKit, KEGG and DGIdb APIs"],
      ],
      links: [
        { label: "Devpost", url: "https://devpost.com/software/asterion" },
        { label: "GitHub", url: "https://github.com/dkimjy/ASTERION/tree/main/Drug-Discoverry-daniel" },
      ],
      sections: [
        {
          h: "The idea",
          body: [
            "A database search returns biological records, and a scoring tool returns a number, but neither shows how a candidate molecule was derived or what evidence shaped it. Asterion puts those steps in one workspace: start with a biological target and a seed molecule, look at the pathway and drug–gene evidence, then follow a visible chain of molecular edits.",
          ],
        },
        {
          h: "How it works",
          body: [
            { list: [
              "Pulls target and pathway context from KEGG and drug–gene interaction records from DGIdb",
              "RDKit validates the seed molecule, applies predefined reaction rules to generate valid analogs, and calculates molecular weight, LogP, and hydrogen-bond donors and acceptors",
              "Candidates are screened with Lipinski’s rule of 5 and shown as a lineage, with the edit behind each generation",
              "Each candidate has a 3D ball-and-stick model you can rotate and zoom",
              "Targets, evidence and candidates are nodes in a Jac graph, and a Jac walker traverses it and records its route",
            ] },
            "Refinement is bounded: up to four improving rounds, stopping early when no valid or better molecule is found.",
          ],
        },
        {
          h: "What went wrong and how we fixed it",
          body: [
            { list: [
              "Biological names don’t map cleanly to database records. KEGG and DGIdb returned different kinds of matches, nothing, or errors, so we handled incomplete responses and showed where each piece of evidence came from.",
              "A reaction rule can suggest a molecule RDKit can’t sanitize or build in 3D. We validate every proposed molecule, throw out invalid and duplicate ones, and stop when nothing better can be found.",
              "It’s easy to overstate results. A drug-like property profile isn’t proof a molecule binds its target, so the app presents the rule-of-5 screen and score as early filters, not evidence that a molecule works.",
            ] },
          ],
        },
        {
          h: "Leading the team",
          body: [
            "We built it in about 16 hours. I taught teammates GitHub, VS Code and agentic coding, then split the work into the interface, a live network-activity display, and debugging so we could merge everything in time.",
          ],
        },
      ],
    },

    {
      id: "minesweeper",
      tagline: "2nd Place, VergeSci Science Fair Winner",
      title: "Mini Minesweeper on Arduino",
      blurb: "A fully playable Minesweeper built from scratch in C++ for an Arduino Uno, with a joystick, a button and a 240×240 display.",
      image: "images/minesweeper-midgame.jpg",
      video: "images/minesweeper-demo.mp4",
      facts: [
        ["When", "Mar – Aug 2026"],
        ["Award", "2nd place, VergeSci Science Fair"],
        ["Built with", "C++, Arduino Uno, ST7789 display, Adafruit GFX"],
        ["Prototype", "Java (text-based)"],
      ],
      links: [
        { label: "GitHub", url: "https://github.com/johnwshi-sudo/Minesweeper-Arduino-ST7789" },
        { label: "Hard mode run", url: "https://youtube.com/shorts/LQpjO-c8Tcs" },
      ],
      sections: [
        {
          h: "Overview",
          body: [
            "A fully playable Minesweeper adapted from my own Java prototype, rebuilt from scratch in C++ for an Arduino Uno. It runs on a 240×240 ST7789 display, with a joystick for moving and revealing and a separate button for flagging.",
            { list: [
              "Three difficulties: Easy 8×8 with 10 mines, Medium 12×12 with 25, Hard 18×18 with 55",
              "Joystick cursor with key repeat when you hold a direction",
              "Flagging, unflagging and chording",
              "Safe first click: no mine within the 3×3 around your first move",
              "Recursive flood-fill to open empty areas",
              "All-time best win time for each difficulty, saved in EEPROM so it survives power-off",
              "Custom title screen, difficulty select, in-game timer and flag counter, and win/loss screens",
            ] },
          ],
        },
        {
          h: "How it works",
          body: [
            "The main loop is a switch-case over the stages of the game: title screen, difficulty select, playing, and game over. Each stage draws its own screen and reads the joystick and buttons.",
            "Picking a difficulty creates two 2D arrays: a hidden, fully solved board and the board the player sees. Both stay blank until the first move. Then firstMove() keeps the 3×3 around it safe, places the mines randomly, and fills in every number tile. drawTile() reads the visible board and draws each tile with its own background and icon.",
            "Clicking the joystick calls revealTile(), which calls revealTileRecursive(). That updates the board, checks for a win (tiles revealed equals non-mine tiles) or a loss, and flood-fills by checking the 3×3 around the move and calling itself on each tile. Chording reveals the surrounding tiles when countAdjacentFlags() matches the number on the tile.",
            "At the end, revealAllMines() shows every mine and colors the tiles green or red, along with your time and the record for that difficulty.",
          ],
        },
        {
          h: "What went wrong and how I fixed it",
          body: [
            { list: [
              "Holding the flag button flagged and unflagged a tile many times a second, which caused visual glitches. I added state-change detection so a press only counts on the moment it goes down, not while it’s held.",
              "Flags would sometimes unflag themselves because the mechanical button bounces. I added debounce delays (100 ms for the button, 50 ms for the joystick click) so one physical press registers once.",
              "Moving the cursor one tile per tilt was slow on an 18×18 board. I added key repeat: after holding a direction for 500 ms, the cursor keeps moving every 150 ms.",
              "My methods mixed 1-based and 0-based indices, which caused a huge number of errors. I rewrote everything to be 0-based.",
              "The recursive flood fill sometimes tried to draw tiles outside the board. I added a strict tileInBounds() check before any tile is touched.",
              "Two boards up to 20×20 had to fit in the Uno’s small SRAM, and memory use affected both upload and game speed. I stored the boards as one-byte integers and had to think about memory in every function.",
              "Redrawing the timer on every loop wasted time, so the timer only redraws every 0.2 seconds using millis() and a lastStatusUpdate variable.",
              "The code was split across files, and the game flow ran into file scope problems. I learned how to share variables and call methods across files.",
            ] },
          ],
        },
        {
          h: "What I learned",
          body: [
            "This was my first time building a graphical interface. I learned C++ syntax and file structure, the Adafruit display library, how recursion uses memory compared with an iterative approach, and how to comment code so other people can read it. Most of all, live input taught me to think of a program as a constant loop, not a series of single inputs.",
          ],
        },
        {
          h: "Hardware",
          body: [
            { list: [
              "Arduino Uno",
              "ST7789 240×240 TFT display over SPI",
              "Analog joystick with a built-in button",
              "Push button for flagging",
              "Five 220 Ω resistors to step the Uno’s 5 V logic down for the 3.3 V display",
            ] },
          ],
        },
      ],
      gallery: [
        { src: "images/minesweeper-win.jpg", caption: "Win screen" },
        { src: "images/minesweeper-loss.jpg", caption: "Loss screen" },
        { src: "images/minesweeper-wiring.jpg", caption: "Wiring" },
      ],
    },

    {
      id: "ultrasonic-detector",
      tagline: "Arduino electronics build",
      title: "Detector Using an Ultrasonic Sensor",
      blurb: "A detector built on an Arduino Uno around an ultrasonic distance sensor.",
      image: "images/ultrasonic.jpg",
      video: "images/ultrasonic-1.mp4",
      facts: [
        ["Built with", "Arduino Uno, ultrasonic sensor, breadboard"],
      ],
      sections: [
        { h: "Overview", body: ["Write-up coming soon."] },
      ],
      gallery: [{ video: "images/ultrasonic-2.mp4", caption: "Another test run" }],
    },

    {
      id: "alginate-beads",
      tagline: "Research with Respect · Team of five",
      title: "Synthesis of Customized Alginate Beads",
      blurb: "Edible-style alginate beads that release flavor, vitamins and electrolytes into a water bottle, so you choose your dose by how many beads you add.",
      image: "images/alginate-2.jpg",
      video: "images/alginate.mp4",
      facts: [
        ["When", "Sep 2026 – Present"],
        ["Team", "Mialie Arbelius, Lily Chang, Finn Moore, Luca Pannozzo, John Shi"],
        ["Methods", "Alginate gelation, spectrophotometry, ImageJ"],
        ["Product name", "Sipple™: your drink, your dose"],
      ],
      sections: [
        {
          h: "The problem",
          body: [
            "People who flavor or supplement their drinks get little control over flavor strength or dose. Pre-mixed drinks lock you into one formula and create a lot of single-use plastic, and juggling several separate pills leads to pill fatigue. Our team, Research with Respect, set out to fold flavor, vitamins and electrolytes into small beads you drop into a 500 mL bottle of water. Want a stronger drink? Add more beads.",
          ],
        },
        {
          h: "The chemistry",
          body: [
            "Sodium alginate is a cheap, non-toxic polymer from brown algae. When a drop of it hits a calcium solution, calcium ions crosslink the alginate chains (the “egg-box” model) and the drop instantly gels into a bead. Anything mixed into the alginate gets trapped inside, then slowly diffuses back out once the bead sits in water. Curing time, alginate concentration and calcium concentration all change how fast that happens.",
            "Our beads carried vitamin B12, vitamin D, glucose, salt and blue raspberry flavoring. We mixed 3% sodium alginate with the flavoring solution at a 2:1 ratio (2% alginate, 33% flavoring) and dripped it through a 14-gauge needle into 2% calcium chloride containing the same 33% flavoring, so the beads wouldn’t be diluted while they cured.",
          ],
        },
        {
          h: "What we did in Phase 1",
          body: [
            { list: [
              "Lab 1: made the flavoring solution and the first prototype beads",
              "Lab 2: remade the beads with FD&C Blue 2 dye and built a standard curve (A = 0.236x + 0.0307) by serially diluting the dye to convert absorbance into concentration",
              "Lab 3: ran a diffusion study, with three beads in 1.5 mL of water for 2.5 to 15 minutes, in triplicate, for beads cured 5, 10 and 15 minutes",
              "Measured bead size in ImageJ: the blue beads averaged 0.344 cm across, with a volume of about 0.038 mL",
            ] },
            "I co-authored the 20-page Phase 1 report and the Phase 2 proposal.",
          ],
        },
        {
          h: "What went wrong and how we fixed it",
          body: [
            { list: [
              "Vitamin B12 turned our first beads pale pink, too faint for the spectrophotometer to read, and the solution lost its smell after a week, so we suspected spoilage. We remade everything with FD&C Blue 2 dye so the release could actually be measured.",
              "Vitamin D didn’t dissolve, which risked leaving solids in the liquid that could throw off readings.",
              "The 15-minute beads released the most dye, the opposite of what we expected. We traced it to curing times overlapping: beads started curing as soon as they were dropped, long before the timer started. For Phase 2, we drop a set number of beads first and then start the timer, separating a new group every 30 seconds.",
              "Most absorbance readings fell below 0.2, where the spectrophotometer is unreliable. Phase 2 uses 20 beads in 5 mL of water to keep readings between 0.2 and 0.8.",
              "Rinsing cuvettes with tap water between trials likely left water behind and diluted samples. We flagged it as a source of error to remove.",
            ] },
          ],
        },
        {
          h: "Phase 2",
          body: [
            "We’re making the beads edible by switching to food-grade sodium alginate and calcium lactate gluconate, aiming for a texture like tapioca boba. We’re also testing drip speed (0.5 to 0.7 mL/min) and stirring (none, 100 and 150 rpm) to make the beads rounder and more consistent, and calculating how many beads it takes to reach a target flavor in 500 mL of water.",
          ],
        },
      ],
      gallery: [{ src: "images/alginate-1.jpg", caption: "Finished beads drying" }],
    },

    {
      id: "spectrophotometer",
      tagline: "Independent build",
      title: "Prism Spectrophotometer",
      blurb: "A homemade prism spectrophotometer, built because I couldn’t safely run chemistry at home but could still measure it.",
      image: "images/spectro-setup.jpg",
      facts: [
        ["When", "Jul 2025 – Sep 2026"],
        ["Type", "Independent project"],
        ["Built with", "CAD, 3D printing, glass prism"],
      ],
      models: [
        { src: "models/upper-channel.stl", label: "Upper channel (5.2 in)" },
        { src: "models/base-channel.stl", label: "Base channel (0.8 in)" },
        { src: "models/slit.stl", label: "Slit" },
      ],
      sections: [
        {
          h: "Why I built it",
          body: [
            "After one reaction got me hooked on chemistry, I wanted to experiment at home, but that wasn’t safe. So I built an instrument that measures chemistry instead. A spectrophotometer splits light into its wavelengths so you can see what a sample absorbs.",
          ],
        },
        {
          h: "How it works",
          body: [
            "Light from the source passes through a 0.5 mm slit, gets collimated into a straight beam, and then hits a glass prism that spreads it into a visible spectrum.",
          ],
        },
        {
          h: "What went wrong and how I fixed it",
          body: [
            "Getting a clean spectrum came down to optical alignment. I went through paper-tube collimators first, then designed a light housing in CAD, and tried several different light sources until the dispersion was clear.",
          ],
        },
        {
          h: "The 3D-printed parts",
          body: ["These are the actual CAD files for the housing. Drag to rotate them."],
        },
      ],
      gallery: [{ src: "images/spectro-housing.jpg", caption: "Printed housing with the slit" }],
    },

    {
      id: "unknown-chemicals",
      tagline: "Qualitative wet-lab analysis",
      title: "Identifying Unknown Chemicals",
      blurb: "Identified 3 of 4 unknown solids from a pool of 40 candidates using only qualitative wet-lab tests.",
      image: "images/unknown-flame-tests.jpg",
      facts: [
        ["When", "Mar – Apr 2025"],
        ["Result", "3 of 4 unknowns identified"],
        ["Candidates", "40 compounds"],
        ["Methods", "22 different tests"],
      ],
      sections: [
        {
          h: "Overview",
          body: [
            "We were given four unknown white solids, labeled A through D, that could be any of 40 candidate compounds, from ammonium chloride to zinc sulfate. There were no instruments to just read the answer. Every identification had to come from qualitative tests on the bench, cross-referenced with published data.",
          ],
        },
        {
          h: "How I approached it",
          body: [
            "I built a spreadsheet with every candidate’s formula, molar mass, bonding type, expected flame color, water and ethanol solubility, pH and conductivity, then designed a 22-method testing matrix to tell them apart. The tests included:",
            { list: [
              "Flame tests for the metal ion",
              "Solubility in water and ethanol, conductivity, and pH with strips, universal indicator, bromothymol blue and phenolphthalein",
              "Reactions with NaOH, hydrochloric acid, ammonium hydroxide, sulfuric acid and magnesium",
              "Precipitation tests with calcium nitrate, potassium sulfate and silver nitrate",
              "Halide tests with silver nitrate plus ammonia, and starch plus bleach",
              "Melting behavior on aluminum foil",
            ] },
            "Each result ruled candidates in or out. For example, a crimson flame pointed to lithium, and fizzing with hydrochloric acid pointed to a carbonate.",
          ],
        },
        {
          h: "What went wrong and how I fixed it",
          body: [
            "Results often conflicted. A flame color might point one way while a precipitate pointed another, readings were sometimes faint enough to be contamination, and some published data disagreed with what I saw. Instead of forcing an answer, I marked those tests to redo, retested them, and eliminated candidates systematically, working in daily cycles of bench testing, elimination and retrials until the evidence lined up.",
          ],
        },
      ],
    },

    {
      id: "cheme-car",
      tagline: "U-M ChemE Car Team · Stopping subteam",
      title: "ChemE Car",
      blurb: "Timing chemical reactions precisely enough to tell a car exactly when to stop.",
      image: "",
      facts: [
        ["When", "Sep 2026 – Present"],
        ["Team", "University of Michigan ChemE Car, stopping subteam"],
        ["Reactions", "Chemical chameleon, ethyl acetate saponification"],
      ],
      sections: [
        {
          h: "Overview",
          body: [
            "In ChemE Car competitions, a shoebox-sized car has to travel a set distance and stop, and both the power and the stopping have to come from chemical reactions. On the stopping subteam, our job is the “brakes”: a reaction whose timing we know well enough to stop the car at the right moment.",
            "I’ve run 30+ trials so far, timing the color changes of the chameleon reaction and measuring the heat released by ethyl acetate saponification, so the reactions line up with the car’s internal timer.",
          ],
        },
        {
          h: "The chameleon reaction",
          body: [
            "Glucose reduces potassium permanganate in a basic solution, and the permanganate changes color in stages, from blue to green to yellow. We pour the top solution into the bottom solution, time how long it takes to reach green and then yellow, and repeat across different glucose concentrations. That gives a curve the team can use to pick the right concentration for a given distance.",
          ],
        },
        {
          h: "Ethyl acetate saponification",
          body: [
            "Ethyl acetate reacts with sodium hydroxide and releases heat, so instead of watching for a color, we track the temperature with a probe and time how long the solution takes to warm by a set amount.",
          ],
        },
        {
          h: "What went wrong and how we fixed it",
          body: [
            { list: [
              "The car only gets two minutes to run, so we aimed for reactions that finish in 20 to 90 seconds. Our first ethyl acetate trials were too slow, and some never reached the temperature change we were looking for. We raised the sodium hydroxide concentration to 10% by weight while lowering the total mass for safety.",
              "Ethyl acetate and sodium hydroxide don’t mix well. Since both dissolve in ethanol, we tested adding ethanol to improve contact between them and speed up the reaction.",
              "Ethyl acetate evaporates quickly and boils at 77 °C, so we learned to weigh it out right before each run and to watch the maximum temperature closely.",
            ] },
          ],
        },
      ],
    },
  ],

  experiences: [
    {
      id: "collins-lab",
      tagline: "Michigan Medicine · Lab Assistant",
      title: "Collins Lab",
      blurb: "Keeping a working HIV research lab running safely, from biosafety to inventory.",
      image: "images/collins-lab.jpg",
      facts: [
        ["When", "Oct 2026 – Present"],
        ["Where", "Michigan Medicine, Ann Arbor"],
      ],
      sections: [
        {
          h: "What I do",
          body: [
            { list: [
              "Autoclave lab materials and dispose of biohazardous HIV cell culture waste following bloodborne pathogen and biosafety protocols",
              "Track lab shipments and deliveries in FileMaker",
              "Stock lab inventory, including test tubes and pipette tips",
              "Prepare batches of LB buffer",
            ] },
          ],
        },
      ],
    },
    {
      id: "bu-lab",
      tagline: "Boston University · Research Assistant",
      title: "AI Computer Vision Lab",
      blurb: "Turned a Windows-only MRI research tool into a web app and wrote the guide new researchers learn it from.",
      image: "images/bu-lab.jpg",
      facts: [
        ["When", "Jun – Aug 2026"],
        ["Where", "Boston University AI Computer Vision Lab"],
        ["Built with", "Node.js, File System Access API, Render"],
      ],
      links: [
        { label: "Project preview", url: "https://docs.google.com/document/d/e/2PACX-1vQvvxqmlNaHqeQA8n7FFD7bW8Ss30ESVPS_HuPlcToyG4Xd0_EN4lhYPHLqjusmIw/pub" },
      ],
      sections: [
        {
          h: "The tool",
          body: [
            "The lab uses a tool to measure bone marrow lesions (BML) on knee MRI scans, a biomarker for osteoarthritis. A researcher draws a region around each lesion on the femur, tibia or patella, and the software calculates its size.",
          ],
        },
        {
          h: "What I did",
          body: [
            { list: [
              "Led QA and UX testing on the MRI segmentation tool, finding and fixing frontend bugs with PhD researchers and faculty",
              "Rebuilt the Windows-only desktop software as a web app so it works on any computer",
              "Added file export under the lab’s patient-data privacy protocols",
              "Wrote a 13-page manual and a 13-minute video covering setup, dependencies and troubleshooting, now used to onboard new researchers",
            ] },
          ],
        },
        {
          h: "What went wrong and how I fixed it",
          body: [
            { list: [
              "The original tool only ran on Windows, which locked out anyone on a Mac. I rebuilt it as a web app with a Node.js backend, deployed on Render.",
              "Patient MRI scans can’t be uploaded to an outside server. I used the browser’s File System Access API so the scans stay on the researcher’s own computer the whole time.",
            ] },
          ],
        },
      ],
      gallery: [
        { src: "images/bu-lab-opening-app.jpg", caption: "Opening the app" },
        { src: "images/bu-lab-tools.jpg", caption: "Toolbar for organizing file data" },
      ],
    },
    {
      id: "mandarin-books",
      tagline: "Leadership · Head proofreader and publisher",
      title: "Mandarin Translation Book Initiative",
      blurb: "Translated and published 15 curriculum books for elementary students learning in a new language.",
      image: "",
      facts: [
        ["When", "Jan – Apr 2025"],
        ["For", "Rita E. Miller School"],
      ],
      sections: [
        {
          h: "Overview",
          body: [
            "We translated and published 15 curriculum books for foreign elementary students at Rita E. Miller School. I set up a digital publishing platform and a QR-code system so families could open each book online.",
            "As head proofreader and publisher, I led a team of student translators, running review meetings and feedback rounds to resolve translation issues and keep every book consistent.",
          ],
        },
      ],
    },
    {
      id: "schoolhouse",
      tagline: "Volunteer tutoring · Schoolhouse.world",
      title: "SAT Tutor",
      blurb: "100% positive ratings across 18 sessions with students from 7 countries.",
      image: "",
      facts: [
        ["When", "Jul – Sep 2025"],
        ["Sessions", "18, with students from 7 countries"],
      ],
      links: [{ label: "Schoolhouse profile", url: "https://schoolhouse.world/u/660324" }],
      sections: [
        {
          h: "Overview",
          body: [
            "I personalized materials for each group and ran group reviews with my own flashcard sets, which had more than 50 students using them at once. Every rating I received was positive.",
          ],
        },
      ],
    },
    {
      id: "wen-lab",
      tagline: "Incoming researcher · Multidisciplinary Design Program",
      title: "Wen Lab ImmuneDecoding",
      blurb: "Faculty research position supporting virus-like nanoparticle vaccines and immune profiling.",
      image: "",
      facts: [
        ["When", "Starting Jan 2027"],
        ["Where", "Prof. Fei Wen’s lab, University of Michigan"],
      ],
      sections: [
        {
          h: "Overview",
          body: [
            "I was selected through the Multidisciplinary Design Program for a research position in Prof. Fei Wen’s lab. I’ll be supporting virus-like nanoparticle (VLP) vaccines and immune phenotyping using mass cytometry (CyTOF) data.",
          ],
        },
      ],
    },
  ],

  hobbies: [
    { id: "basketball", tagline: "Hobby", title: "Basketball", image: "", blurb: "A line about how and where you play.", sections: [{ h: "", body: ["Write a few sentences here."] }] },
    { id: "weightlifting", tagline: "Hobby", title: "Weightlifting", image: "", blurb: "A line about your training.", sections: [{ h: "", body: ["Write a few sentences here."] }] },
    { id: "climbing", tagline: "Hobby", title: "Rock Climbing", image: "", blurb: "A line about climbing.", sections: [{ h: "", body: ["Write a few sentences here."] }] },
    { id: "skiing", tagline: "Hobby", title: "Skiing", image: "", blurb: "A line about skiing.", sections: [{ h: "", body: ["Write a few sentences here."] }] },
    { id: "piano", tagline: "Hobby", title: "Piano", image: "", blurb: "A line about playing piano.", sections: [{ h: "", body: ["Write a few sentences here."] }] },
    { id: "food", tagline: "Hobby · on Beli", title: "Food Blogging", image: "", blurb: "A line about the places you rate.", sections: [{ h: "", body: ["Write a few sentences here."] }] },
    { id: "electronics", tagline: "Hobby", title: "DIY Electronics", image: "", blurb: "A line about what you like to build.", sections: [{ h: "", body: ["Write a few sentences here."] }] },
  ],
};
