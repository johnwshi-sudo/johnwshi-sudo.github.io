// ------------------------------------------------------------
// All of the site's text lives here.
//
// Each entry becomes a card on the home page and its own detail page
// (item.html?id=<id>).
//
// id:       short name used in the page link, no spaces
// tagline:  the short line on top of the card (award, event, employer)
// title:    name of the project or experience
// blurb:    the short line shown on the card
// summary:  optional longer intro on the detail page (falls back to blurb)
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
        "“With these powders and liquids, we’re going to synthesize aspirin.” Immediately, I thought, “No way.”",
        "Apparently, yes way.",
        "If such a fundamental drug can be made this easily, then imagine all the thousands of other, undiscovered chemicals that hold the potential to cure the world’s most pressing diseases.",
        "That question became even more real when my own family began to have medical issues. Desperate, I hoped to find answers by venturing into a cancer biology course. I soon found out that I could know all of cancer biology on paper, yet still be powerless in real life.",
        "That realization brought me to where I am now: chemistry. My genuine passion is to direct the forces of nature for impact. Chemistry is the science of physical molecules, interesting reactions, bodily pathways and chemical mechanisms that can all be leveraged to, essentially, do good for the world. That is what lights my fire.",
        "Whether it’s transport, food, energy, agriculture or pharmaceuticals, I am open to any field that harnesses chemistry’s potential for good, with a primary focus on wet-lab research and chemical synthesis. Today, I am looking for opportunities to translate lab-scale discoveries into scalable solutions, particularly in pharmaceuticals and therapeutics.",
        "The desire to uncover revolutionary compounds continues to linger. Luckily, chemical engineering is the exact solution. It’s what brought hope to our home, and what I hope to extend to families just like mine.",
        "Thank you for reading my story.",
      ],
    },
  ],
};

const CONTENT = {
  projects: [
    {
      id: "invest-detroit",
      tagline: "U-M Business+Tech AI Sprint · Client project",
      title: "Underwriting Assistant for Invest Detroit™",
      blurb: "Software that analyzes client financials for Invest Detroit™.",
      summary: "Software that takes in a borrower’s financial documents and drafts an Investment Summary in minutes instead of about 17 days, passing 99.97% of its checks.",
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
            "Invest Detroit is a Michigan community development lender that fills the financing gaps banks won’t. Before a loan goes to committee, an underwriter re-keys the borrower’s business plan, projections, financial statements and rent rolls into a template __by hand__, then analyzes it, __once again, by hand__. Each Investment Summary took about __17 days__.",
          ],
        },
        {
          h: "What we built",
          body: [
            "An underwriter uploads a borrower’s PDF package and gets back a draft Investment Summary in Invest Detroit’s own format. They review it, edit any input (which recalculates everything), and export it to Word. The summary includes:",
            { list: [
              "Operating highlights, EBITDA, debt service and __DSCR__",
              "Ratio exhibits, break-even and vacancy sensitivity, sources and uses, rent roll, collateral and LTV",
              "__Checks against Invest Detroit’s 2026 credit guidelines__, with every exception listed",
              "__An industry comparison by NAICS code__ using IRS Statistics of Income data",
              "A draft term sheet and risk rating",
            ] },
            "In short, Invest Detroit can run its entire financial analysis of a client from one file upload. The result follows the same templates, calculations and format Invest Detroit already uses, __cutting the analysis from an estimated 17 days to minutes__.",
          ],
        },
        {
          h: "How it works",
          body: [
            "The software reads the uploaded documents and does all of the financial math itself. __No number comes from the AI__; every figure comes from actual calculations in code. Every value it extracts keeps its source document, page and confidence, and the review screen opens the exact page it came from.",
            "The software checks its own work and __deletes uploaded files within 24 hours__ for confidentiality. Anything missing becomes a visible “Underwriter to complete” placeholder instead of a guess, so every uncertainty is __left for Invest Detroit to review__ before the summary is exported. The tool drafts; people decide.",
          ],
        },
        {
          h: "What went wrong and how we fixed it",
          body: [
            { list: [
              "Invest Detroit sent us redacted client documents along with their own Investment Summaries for those clients. However, __four of the five sample PDFs were image-only scans with no text layer__, so normal parsing returned nothing. We switched to having Claude read each page as an image. To make that reliable, the team went through every PDF by hand, cleaned up pages so they were fully legible, and in the process learned Invest Detroit’s methods line by line.",
              "Invest Detroit wanted each client’s numbers compared against NAICS industry data to make sure they were realistic and not fabricated. That data changes over time, which would make a hard-coded comparison go stale. We __built an agent into the software__ that looks up the most recent NAICS data each time it runs, so the comparison stays current.",
              "__Invest Detroit’s own sample memos had spreadsheet errors.__ A “Net Margin” row repeated Gross Margin, a cash-flow row pointed at the real-estate-tax row, and some labeled percentages didn’t match their math (a “10%” contingency was really 8.8%). Instead of copying those mistakes, the tool computes the correct value and documents the difference.",
              "Several inputs the memos depend on, like the debt schedule, appraisal and credit reports, __weren’t in the documents at all__. Rather than let the model fill them in, we made them underwriter inputs on their own tab.",
              "We had to __reverse-engineer Invest Detroit’s exact methods__, like how they compute EBITDA, debt service and break-even sales, until the tool matched their numbers to the dollar.",
              "Because this is software meant for real client data, security mattered. We had the software delete documents after processing (Invest Detroit is adding its own security layer on top). Then we found it was still keeping a history of past analyses, so the team dug through the source code __to find and change how the software kept memory of client data__.",
            ] },
          ],
        },
        {
          h: "Testing",
          body: [
            "To stress-test the software, I generated __580+ fictional borrower packages__ modeled on the redacted files Invest Detroit sent, and checked the output against an independent answer key. We iterated on the extraction and calculation code until it passed __43,039 of 43,051 checks (99.97%)__ and caught every planted error, such as flipped signs and duplicate uploads.",
            "Against Invest Detroit’s two real sample Investment Summaries, __387 figures were compared and 353 matched exactly__. Every other difference was explained by display rounding, an exact solve where the sample used Excel Goal Seek, or an error in the sample itself. None were unexplained.",
          ],
        },
        {
          h: "What I learned",
          body: [
            "Building software alongside a real company taught me how to turn a client’s actual needs into a working product. I learned how to work with messy real-world data, test a system against an answer key, and __build an agent__ (for the NAICS checks). Along the way I got an inside look at how a modern lender decides whether a client is a good or bad investment.",
            "Giving periodic presentations and updates to Invest Detroit showed me the business side of building software. Working on one codebase with a team sharpened my skills in GitHub, prompting, and industry standards for security, compliance and reliability.",
          ],
        },
      ],
      gallery: [{ src: "images/invest-detroit.jpg", caption: "The upload workspace" }],
    },

    {
      id: "alginate-beads",
      tagline: "Research with Respect · Team of five",
      title: "Synthesis of Customized Alginate Beads",
      blurb: "Synthesis & analysis of consumer alginate beads.",
      summary: "Alginate beads that release flavor, vitamins and electrolytes into a water bottle, so the drinker chooses their dose by how many beads they add.",
      image: "images/alginate-2.jpg",
      video: "images/alginate.mp4",
      videoCaption: "Lab 1: a syringe pump drips the alginate mix into the stirred calcium chloride bath. The beads are pink because this was before we switched to blue dye.",
      facts: [
        ["When", "Sep 2026 – Present"],
        ["Team", "J. Shi and four teammates (Research with Respect)"],
        ["My role", "Hands-on in all three labs, the analysis and the report"],
        ["Methods", "Alginate gelation, UV-Vis spectrophotometry, serial dilution, ImageJ"],
        ["Product name", "Sipple™: your drink, your dose"],
      ],
      links: [
        { label: "Phase 1 report (PDF)", url: "docs/alginate-phase1-report.pdf" },
        { label: "Presentation slides (PDF)", url: "docs/alginate-phase1-slides.pdf" },
      ],
      sections: [
        {
          h: "The problem",
          body: [
            "People who flavor or supplement their water get almost no control over flavor strength or dose. Pre-mixed drinks lock you into one formula and generate a lot of single-use plastic (the US produced about 14.5 million tons of plastic packaging in 2019 and recycled only 2.4 million). Taking several separate supplement pills leads to __pill fatigue__, and people stop taking them.",
            "Our team, Research with Respect, set out to fold flavor, vitamins and electrolytes into small beads you drop into a 500 mL bottle of water. __Want a stronger drink? Add more beads.__",
          ],
        },
        {
          h: "The chemistry",
          body: [
            "Sodium alginate is a cheap, non-toxic polymer extracted from brown algae. When a drop of it hits a calcium chloride bath, Ca²⁺ ions bind the guluronic-acid blocks of neighboring chains and __crosslink them into a gel__ (the “egg-box” model), so each drop instantly becomes a bead. Anything mixed into the alginate is trapped inside, then __diffuses back out__ once the bead sits in water. Curing time, alginate concentration and calcium concentration all change how fast that happens, and curing time was the variable we chose to tune.",
            "Each ingredient had a reason. About half the population is low in __vitamin D__, 10–20% of older adults are deficient in __vitamin B12__, athletes lose __salt and sugar__ when they sweat, and __blue raspberry__ extract makes it taste good.",
            { img: "images/alginate-ingredients.jpg", caption: "Our ingredients, left to right: vitamin D, glucose, blue raspberry flavoring, sodium chloride and vitamin B12." },
          ],
        },
        {
          h: "What we did in Phase 1",
          body: [
            { h3: "Lab 1 · First prototype" },
            "We made a 6 mL flavoring solution (0.1 g vitamin B12, 0.1 g NaCl, 1 g glucose, 0.5 mL blue raspberry flavoring, 5,000 IU vitamin D) and __dripped it with 2% sodium alginate through a 14-gauge needle__ into a 2% CaCl₂ curing bath. The bath carried the same flavoring concentration as the beads, so flavor wouldn’t be pulled out of the beads while they cured. Beads were stored in 0.2% CaCl₂ so they wouldn’t keep curing or leak.",
            { h3: "Lab 2 · Remake with dye and a standard curve" },
            "We remade a triple batch with __FD&C Blue 2 dye__ so release could be measured, mixing two parts 3% alginate with one part flavoring (2% alginate, 33% flavoring). Then we __serially diluted the dye seven times__, from 100% down to 0.78%, and measured each standard on the spectrophotometer to build a standard curve.",
            { imgs: [
              { src: "images/alginate-stirring.jpg", caption: "Mixing the flavoring solution" },
              { src: "images/alginate-dilutions.jpg", caption: "Serial dilution standards for the curve" },
            ] },
            { h3: "Lab 3 · Diffusion study" },
            "We split about 50 beads into each of three curing times (5, 10 and 15 minutes). For each, we placed __three beads in 1.5 mL of DI water__ for 2.5, 5, 7.5, 10 and 15 minutes, __in triplicate__, then moved 1 mL into a cuvette and read its absorbance at 610 nm. That’s 45 readings in total.",
            { imgs: [
              { src: "images/alginate-diffusion-tubes.jpg", caption: "Three beads per tube, releasing dye" },
              { src: "images/alginate-spectro.jpg", caption: "Cuvettes loaded in the spectrophotometer" },
            ] },
            "I was hands-on in all three labs and contributed to every part of the project, from bead synthesis and measurements to the data analysis. I co-authored the 20-page Phase 1 report (linked at the top) and the Phase 2 proposal.",
          ],
        },
        {
          h: "Results",
          body: [
            { h3: "Bead size and shape" },
            "We measured 10 random beads from each batch in ImageJ, across two perpendicular diameters. The ratio of the two diameters shows how round a bead is (1.0 is a perfect sphere).",
            { table: {
              caption: "Bead measurements (n = 10 per batch, mean ± sample SD)",
              head: ["", "Lab 1 (pink)", "Lab 2 (blue)"],
              rowHead: true,
              rows: [
                ["Mean diameter", "0.370 cm", "0.416 cm"],
                ["Roundness (diameter ratio)", "1.059 ± 0.080", "1.101 ± 0.061"],
                ["Surface area", "0.432 ± 0.012 cm²", "0.546 ± 0.040 cm²"],
                ["Volume", "≈ 0.027 mL", "≈ 0.038 mL"],
              ],
              note: "Target volume was about 0.03 mL. The blue beads came out slightly large and slightly oval.",
            } },
            { imgs: [
              { src: "images/alginate-pink-beads.jpg", caption: "Lab 1: pale pink beads (B12 only)" },
              { src: "images/alginate-blue-beads.jpg", caption: "Lab 2: blue beads with FD&C Blue 2" },
            ] },
            { h3: "Standard curve" },
            { table: {
              caption: "FD&C Blue 2 + flavoring standards",
              head: ["Concentration (%)", "0 (blank)", "0.78", "1.56", "3.13", "6.25", "12.5"],
              rowHead: true,
              rows: [["Absorbance", "0.000", "0.200", "0.392", "0.801", "1.553", "2.954"]],
              note: "Linear fit: __A = 0.236x + 0.0307, R² = 0.999__. The 25–100% standards were too concentrated to read.",
            } },
            { img: "images/alginate-standard-curve.png", caption: "Standard curve used to turn every absorbance reading into a dye concentration." },
            { h3: "Diffusion study" },
            { table: {
              caption: "Average absorbance at 610 nm by curing time (3 beads in 1.5 mL, n = 3, mean ± SD)",
              head: ["Diffusion time", "Cured 5 min", "Cured 10 min", "Cured 15 min"],
              rowHead: true,
              rows: [
                ["2.5 min", "0.095 ± 0.013", "0.110 ± 0.023", "0.141 ± 0.010"],
                ["5 min", "0.141 ± 0.017", "0.116 ± 0.003", "0.223 ± 0.028"],
                ["7.5 min", "0.195 ± 0.026", "0.153 ± 0.020", "0.188 ± 0.031"],
                ["10 min", "0.192 ± 0.017", "0.140 ± 0.014", "0.216 ± 0.015"],
                ["15 min", "0.182 ± 0.023", "0.148 ± 0.020", "0.276 ± 0.031"],
              ],
              note: "Converted with the standard curve, the released dye ranged from 0.27% to 1.04% of the stock concentration.",
            } },
            { img: "images/alginate-diffusion-chart.png", caption: "Release over time for each curing time. Error bars are one standard deviation." },
            { h3: "What the data says" },
            { list: [
              "__The beads work.__ They formed reliably and released their contents into water, which proves the basic product idea.",
              "Beads cured 10 minutes released less than beads cured 5 minutes at four of five time points, the expected direction if longer curing tightens the gel. But the trend is weak, and the replicate ranges overlap at 2.5 minutes.",
              "__Beads cured 15 minutes released the most__, the opposite of what we expected, and varied the most between replicates.",
              "Release peaked around 7.5 minutes and then dipped slightly. Diffusion can’t reverse, so that dip is noise about the size of our replicate spread.",
              "Bottom line: the concept is proven, but the precision isn’t there yet, so __the product isn’t ready for consumers__. Phase 2 fixes that.",
            ] },
          ],
        },
        {
          h: "What went wrong and how we fixed it",
          body: [
            { list: [
              "__Vitamin B12 turned our first beads pale pink__, too faint for the spectrophotometer to read. We added FD&C Blue 2 dye so release could actually be measured.",
              "After a week in storage, __the flavoring solution had lost its smell__ and we suspected spoilage. Rather than test questionable beads, we remade the whole batch from scratch in Lab 2.",
              "__Vitamin D didn’t dissolve.__ Solid particles in the liquid could scatter light and throw off absorbance readings, so we flagged it for the edible Phase 2 formula.",
              "We ran out of glucose for the triple batch and used 1.3 g instead of 3 g. We judged it wouldn’t meaningfully change bead porosity and documented it.",
              "__Curing times overlapped.__ All beads were dripped in one large, untimed batch over several minutes and left in the calcium bath the whole time, so they started curing the moment they were dropped, long before any timer. A bead labeled “5 minutes” may have cured longer than one labeled “15 minutes,” which is the most likely reason the 15-minute beads released the most. We split the batch into thirds to even it out, and for Phase 2 we __drop a set number of beads first, then start the timer__, pulling a new group out of the bath every 30 seconds from a syringe pump.",
              "__Most absorbance readings fell below 0.2__, where the spectrophotometer is unreliable. Phase 2 uses 20 beads in 5 mL of water to keep readings between 0.2 and 0.8.",
              "The dye wasn’t at the same concentration everywhere: the stored flavoring solution used 500 µg/mL, while the beads and standards used 300 µg/mL. Phase 2 uses __one dye concentration for both the standards and the beads__ so the curve applies directly.",
              "__We reused cuvettes__ and rinsed them with tap water between the 5- and 10-minute trials. Leftover water could dilute samples and its minerals can absorb light, which may have pulled those readings down. Phase 2 uses fresh cuvettes.",
              "Our diffusion times were too short to see the release level off. Phase 2 __extends diffusion until absorbance plateaus__, so we can report the time to full release.",
              "The blue beads came out about 25% larger than our 0.03 mL target and slightly oval. Phase 2 tests drip speed and stirring to make them rounder and more consistent.",
            ] },
          ],
        },
        {
          h: "Phase 2",
          body: [
            "We’re making the beads __edible__ by switching to food-grade sodium alginate and calcium lactate gluconate, aiming for a texture like tapioca boba. We’re also testing __drip speed (0.5 to 0.7 mL/min) and stirring (none, 100 and 150 rpm)__ to make the beads rounder and more consistent, and calculating __how many beads it takes to reach a target flavor in 500 mL of water__.",
            "We’re also fixing every Phase 1 error above: fresh cuvettes, one dye concentration, more beads per sample, longer diffusion, and pulling beads out of the curing bath every 30 seconds instead of leaving them all in for the full 15 minutes. The Phase 2 report will be linked here when it’s done.",
          ],
        },
      ],
      gallery: [
        { src: "images/alginate-strainer.jpg", caption: "Blue beads straining after curing" },
        { src: "images/alginate-1.jpg", caption: "Finished beads drying" },
        { src: "images/alginate-racks.jpg", caption: "Diffusion samples, 45 in all" },
      ],
    },

    {
      id: "minesweeper",
      tagline: "2nd Place, VergeSci Science Fair Winner",
      title: "Mini Minesweeper on Arduino",
      blurb: "240×240 pixel playable Arduino Minesweeper.",
      summary: "A fully playable Minesweeper built from scratch in C++ for an Arduino Uno, with a joystick, a button and a 240×240 display.",
      image: "images/minesweeper-midgame.jpg",
      youtube: { id: "LQpjO-c8Tcs", caption: "Clearing hard mode: 18×18 board, 55 mines" },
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
      id: "unknown-chemicals",
      tagline: "AP Chemistry final practical · Team lab",
      title: "Identifying Unknown Chemicals",
      blurb: "Identification of 4 unknown chemicals out of 40 candidates.",
      summary: "Identified 3 of 4 unknown white solids from a pool of 40 candidates using only qualitative wet-lab tests.",
      image: "images/unknown-flame-tests.jpg",
      facts: [
        ["When", "Mar – Apr 2025"],
        ["Result", "3 of 4 identified, incl. lithium carbonate and citric acid"],
        ["Candidates", "40 compounds"],
        ["Methods", "22-test qualitative matrix"],
      ],
      links: [
        { label: "Our candidate spreadsheet (.xlsx)", url: "docs/unknowns-candidate-database.xlsx", download: true },
      ],
      sections: [
        {
          h: "Overview",
          body: [
            "This was the defining lab practical of my AP Chemistry course. We were given four unknown white solids, labeled A through D, that could be any of 40 candidate compounds, from ammonium chloride to zinc sulfate. There were no instruments to just read the answer. __Every identification had to come from qualitative tests on the bench__, cross-referenced with published data.",
          ],
        },
        {
          h: "How we approached it",
          body: [
            "Our team built a spreadsheet with every candidate’s formula, molar mass, bonding type, expected flame color, water and ethanol solubility, pH and conductivity, then __designed a 22-method testing matrix__ to tell them apart. The spreadsheet is linked at the top of this page. The tests included:",
            { list: [
              "Flame tests for the metal ion",
              "Solubility in water and ethanol, conductivity, and pH with strips, universal indicator, bromothymol blue and phenolphthalein",
              "Reactions with NaOH, hydrochloric acid, ammonium hydroxide, sulfuric acid and magnesium",
              "Precipitation tests with calcium nitrate, potassium sulfate and silver nitrate",
              "Halide tests with silver nitrate plus ammonia, and starch plus bleach",
              "Melting behavior on aluminum foil",
            ] },
            "Each result ruled candidates in or out. A crimson flame pointed to lithium, and fizzing with hydrochloric acid pointed to a carbonate. Because the tests overlapped, agreeing results __guided us to the right compound, but one wrong result could just as easily misdirect us__.",
          ],
        },
        {
          h: "How the lab days ran",
          body: [
            { h3: "Day one" },
            "We tried to check off as many boxes as we could. We started with flame tests, since they eliminate the most candidates at once, then moved to halide tests, melting, precipitation and solubility. With limited time, we __ran the most informative tests first__.",
            { h3: "Every day after" },
            "Each unknown had its own tally of the 40 candidates, and we narrowed it down day by day through __systematic elimination and retrials__, checking each result against published data. Ruling out a candidate took a __unanimous team decision__. In lab, everyone had a job at all times: recording data, cleaning glassware for the next trial, or running reactions.",
            "Every night, we planned the next day: who would do what and when, and how the plan would change depending on the outcome (for example, if A formed a precipitate, switch to a different set of tests).",
            { h3: "When the results got murky" },
            "Near the end, most of the remaining reactions were borderline. Were those bubbles? Was it endothermic? Was that a precipitate or just cloudiness? To get clear answers, we __overloaded reactions__ with extra reagent, leaned on odor, and even __combined several of the given reagents__ to force a defining outcome.",
          ],
        },
        {
          h: "What went wrong and how we fixed it",
          body: [
            { list: [
              "__Results conflicted, a lot.__ A flame color might point one way while a precipitate pointed another, some readings were faint enough to be contamination, and some published data disagreed with what we saw. Every conflicting result was marked for a redo instead of forced into an answer.",
              "__Some unknowns came down to two candidates.__ Our first two unknowns were clearly carbonates, but narrowing down which one was hard. Unknown A, for example, could have been ammonium carbonate or sodium carbonate, and nearly every reaction looked the same. We had to rely on odor, whether a reaction was exothermic or endothermic (barely noticeable at this scale), and very faint precipitates.",
              "When retesting still didn’t settle it, we pushed reactions to extremes. Unknown D came down to a tiny bubbling result in the silver nitrate and ammonia halide test. We __overloaded both reactants and got a clear negative__, which ruled out our other guess, sodium iodide, and confirmed __citric acid__.",
              "__Contamination was the biggest problem of the whole practical.__ Early on, reactions that seemed to form precipitates were disproven on retrial. Several classes were sharing the same beakers and reagents, so contaminants survived normal cleaning. Once we figured that out, we cleaned our own glassware thoroughly before every reaction and ran repeat trials of the same reaction on the same day.",
            ] },
          ],
        },
        {
          h: "What I learned",
          body: [
            "This practical pulled together every wet-lab technique that first got me into chemistry, in a fast cycle of bench work, immediate analysis and planning for the next day.",
            { list: [
              "__Lab safety:__ PPE, following the lab’s SOPs, handling potentially hazardous chemicals, and proper disposal",
              "__Applying chemical theory__, like reaction prediction, acid–base chemistry, solubility, kinetics and phase changes, to explain what happened on the bench",
              "__Teamwork in a tight space__, sharing sinks, benches, glassware and reagents, and adapting the plan as materials and results changed",
              "__Documentation__: detailed notes on every reaction, cross-referenced against chemical databases",
            ] },
            "That loop of testing, documenting, explaining and repeating based on data is what I expect real lab work to look like, and it’s where I learned the most.",
          ],
        },
      ],
    },

    {
      id: "asterion",
      tagline: "JacHacks hackathon · Team of four",
      title: "Asterion: Drug Discovery Software",
      blurb: "Drug discovery software.",
      summary: "A drug-discovery workspace that proposes candidate molecules and shows the evidence and edits behind each one.",
      image: "images/asterion.jpg",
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
            "A database search returns biological records, and a scoring tool returns a number, but neither shows how a candidate molecule was derived or what evidence shaped it. __Asterion puts those steps in one workspace__: start with a biological target and a seed molecule, look at the pathway and drug–gene evidence, then follow a visible chain of molecular edits.",
            "We built it for the JacHacks hackathon, so __the whole project is written in the Jac language__.",
          ],
        },
        {
          h: "How it works",
          body: [
            { list: [
              "Pulls target and pathway context from __KEGG__ and drug–gene interaction records from __DGIdb__, two public catalogs of biological and known-drug data",
              "__RDKit__ validates the seed molecule, applies predefined reaction rules to generate valid analogs, and calculates molecular weight, LogP, and hydrogen-bond donors and acceptors",
              "Candidates are screened with __Lipinski’s rule of 5__ and shown as a lineage, with the edit behind each generation",
              "Each candidate has a __3D ball-and-stick model__ you can rotate and zoom",
              "Targets, evidence and candidates are nodes in a Jac graph, and a Jac walker traverses it and records its route",
            ] },
            "Refinement is bounded: up to four improving rounds, stopping early when no valid or better molecule is found.",
            { img: "images/asterion-landing.jpg", caption: "The starting screen: enter a target (here EGFR in non-small cell lung cancer), its pathway, and a seed molecule as SMILES." },
            { img: "images/asterion-jac-graph.jpg", caption: "The live Jac graph after a run. The walker goes from the target to its KEGG and DGIdb evidence, then down the chain of candidates derived from the seed." },
          ],
        },
        {
          h: "What went wrong and how we fixed it",
          body: [
            { list: [
              "Biological names don’t map cleanly to database records. KEGG and DGIdb returned different kinds of matches, nothing, or errors, __so we handled incomplete responses and showed where each piece of evidence came from__.",
              "A reaction rule can suggest a molecule RDKit can’t sanitize or build in 3D. We validate every proposed molecule, __throw out invalid and duplicate ones, and stop when nothing better can be found__.",
              "It’s easy to overstate results. __A drug-like property profile isn’t proof a molecule binds its target__, so the app presents the rule-of-5 screen and score as early filters, not evidence that a molecule works.",
            ] },
          ],
        },
        {
          h: "Leading the team",
          body: [
            "We built Asterion in about 16 hours. Before we could split the work, I had to get everyone set up: I showed teammates how to connect their folders to VS Code and VS Code to coding agents, how to write __clear prompts and have the AI check and iterate on its own work__, and the full GitHub workflow, from navigation and security to merging one project with multiple collaborators.",
            "Then I split the work into the interface, a live network-activity display, and debugging, so each teammate had a concrete responsibility and we could merge everything on GitHub in time.",
          ],
        },
        {
          h: "What I learned",
          body: [
            "This project strengthened my understanding of AI prompting, software development logistics, and collaborating on a shared codebase. I learned to build a working web interface with AI and to __integrate KEGG, DGIdb and RDKit__ to find, categorize and visualize molecules on demand.",
            "It was also my first hackathon. Building, testing, iterating and debugging all within 24 hours was new, and so was teaching agentic coding to others. It won’t be my last.",
          ],
        },
      ],
    },

    {
      id: "spectrophotometer",
      tagline: "Independent build · On hold",
      title: "Prism Spectrophotometer",
      blurb: "Homemade spectrophotometer instrument using a prism.",
      summary: "A homemade prism spectrophotometer I designed and 3D-printed on my own. It isn’t finished, but it taught me how much patience real engineering takes.",
      image: "images/spectro-setup.jpg",
      video: "images/spectro-prism.mp4",
      videoCaption: "Testing the prism’s angle on top of the printed housing.",
      facts: [
        ["When", "Jul 2025 – Sep 2026"],
        ["Type", "Independent project"],
        ["Status", "On hold, not yet producing measurements"],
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
            "After one reaction got me hooked on chemistry, I wanted to experiment at home, but that wasn’t safe. So I set out to build an instrument that measures chemistry instead. A spectrophotometer splits light into its wavelengths so you can see which colors a sample absorbs, the same measurement I later relied on to track dye release in my [alginate bead project](item.html?id=alginate-beads).",
          ],
        },
        {
          h: "How it works",
          body: [
            "Light from the source passes through a __0.5 mm slit__, gets __collimated__ into a straight beam, and then hits a __glass prism__ that bends each wavelength by a different amount, spreading white light into a visible spectrum. A sample placed in the beam would absorb some of those colors, and measuring which ones and how much is what identifies it.",
          ],
        },
        {
          h: "What went wrong and how I fixed it",
          body: [
            { list: [
              "__Getting a clean spectrum came down to alignment.__ Small angle errors between the slit, collimator and prism blurred or shifted the colors.",
              "My first collimators were paper tubes, which couldn’t hold the beam steady. I moved to a __light housing I designed in CAD and 3D-printed__, with a separate slit piece and channels that fix every part’s position.",
            ] },
            { imgs: [
              { src: "images/spectro-prototype-tube.jpg", caption: "First prototype: a paper-tube collimator in front of a bulb" },
              { src: "images/spectro-prototype-slit.jpg", caption: "A foil slit taped over the tube’s end" },
            ] },
            { list: [
              "Different light sources gave very different spectra, so I tried several until the dispersion was clear enough to see the full band of colors.",
            ] },
          ],
        },
        {
          h: "Where it stands",
          body: [
            "The optics work. The photo below is the spectrum from an early paper-tube prototype in sunlight. I don’t have a photo of the spectrum inside the final printed housing, because holding the light source, housing and prism in alignment while taking the picture is a two-person job, and I built this alone. What’s missing is the detector and calibration needed to turn that spectrum into real absorbance numbers, so __I don’t have measurements or conclusions to report yet__. I’ve put the project on hold while I focus on lab research, and I’m keeping it here because of what building it taught me.",
            { imgs: [
              { src: "images/spectro-rainbow.jpg", caption: "A full rainbow split out by the prism from the paper-tube prototype" },
              { src: "images/spectro-cad.jpg", caption: "Designing the light housing in CAD" },
            ] },
          ],
        },
        {
          h: "What I learned",
          body: [
            { list: [
              "__Engineering is iterative and tedious.__ Most of the work was small adjustments, reprints and re-tests, not big breakthroughs.",
              "__Light physics__: how a prism disperses wavelengths and why slit width and collimation decide how sharp a spectrum is",
              "__CAD and 3D printing__: designing parts that hold optics at exact angles, then printing and refitting them",
              "__Mechanics and basic electronics__: mounting and aligning parts, and how a sensor would need to respond to different wavelengths",
            ] },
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
      id: "cheme-car",
      tagline: "U-M ChemE Car Team · Stopping subteam",
      title: "ChemE Car",
      blurb: "Gathering chameleon time-based reaction data.",
      summary: "Timing chemical reactions precisely enough to tell a car exactly when to stop.",
      image: "images/cheme-chameleon.jpg",
      video: "images/cheme-chameleon.mp4",
      videoCaption: "Three chameleon mixes side by side (9 g, 19 g and 30 g glucose). The one with the most glucose reaches yellow first.",
      facts: [
        ["When", "Sep 2026 – Present"],
        ["Team", "University of Michigan ChemE Car, stopping subteam"],
        ["Reactions", "Chemical chameleon, ethyl acetate saponification, traffic light"],
        ["Data", "30+ chameleon runs by me, 500+ by the team"],
      ],
      sections: [
        {
          h: "Overview",
          body: [
            "In ChemE Car competitions, a shoebox-sized car has to travel a set distance and stop, and both the power and the stopping have to come from chemical reactions. On the stopping subteam, our job is the “brakes”: __a reaction whose timing we know well enough to stop the car at the right moment__.",
            "This year we’ve focused on the __chemical chameleon reaction__, where potassium permanganate, glucose and sodium hydroxide in water change color in stages, from purple to blue to green to honeycomb yellow. A wavelength detector the team calls “valve” reads those color changes, and the chassis team converts that data into timing for the car’s brakes.",
            "I’ve run __30+ chameleon trials__ so far, timing its color changes with “valve” and measuring the heat released by ethyl acetate saponification, so that __the reactions line up with the car’s internal timer__. We’ve also started testing the traffic light reaction.",
          ],
        },
        {
          h: "The chameleon reaction",
          body: [
            "Glucose reduces potassium permanganate in a basic solution. As the manganese steps down through its oxidation states, the color shifts from purple to blue to green to honeycomb yellow. __We pour the top solution into the bottom solution, time how long it takes to reach green and then yellow, and repeat across different glucose concentrations.__ That gives a curve the team can use to pick the right concentration for a given distance.",
            "The video at the bottom of this page shows three glucose and NaOH mixes side by side, from 9 g to 30 g of glucose. The jar with the most glucose reaches yellow first.",
            { imgs: [
              { src: "images/cheme-valve-run1a.png", caption: "“valve” readings from one chameleon run" },
              { src: "images/cheme-valve-run4a.png", caption: "“valve” readings from a second run" },
            ], caption: "Each colored line is one wavelength channel of “valve” over time (milliseconds). As the solution changes color, the light reaching each channel rises or falls, then levels off once the reaction finishes." },
          ],
        },
        {
          h: "Ethyl acetate saponification",
          body: [
            "Ethyl acetate reacts with sodium hydroxide and releases heat, so instead of watching for a color, we track the temperature with a probe and time how long the solution takes to warm by a set amount.",
          ],
        },
        {
          h: "The traffic light reaction",
          body: [
            "Our newest candidate uses __indigo carmine, glucose and sodium hydroxide__. As glucose uses up the dissolved oxygen, the indicator steps from green to red to yellow, much like a traffic light. Like the chameleon, we time each color change across concentrations to see whether it gives the car a more reliable stopping signal.",
          ],
        },
        {
          h: "What went wrong and how we fixed it",
          body: [
            { list: [
              "The car only gets two minutes to run, so we aimed for reactions that finish in 20 to 90 seconds. Our first ethyl acetate trials were too slow, and some never reached the temperature change we were looking for. __We raised the sodium hydroxide concentration to 10% by weight while lowering the total mass for safety.__",
              "Ethyl acetate and sodium hydroxide don’t mix well. Since both dissolve in ethanol, __we tested adding ethanol to improve contact between them and speed up the reaction__.",
              "Ethyl acetate evaporates quickly and boils at 77 °C, so we learned to weigh it out right before each run and to watch the maximum temperature closely.",
              "__To speed up data collection, we run several trials at once__, which makes us heavily dependent on “valve.” When it glitches, the data gets biased, and when it’s down we time color changes by eye. Everyone’s idea of “yellow” is a little different, so each person’s reaction times are only compared with their own, which keeps the data consistent.",
            ] },
          ],
        },
        {
          h: "What I learned",
          body: [
            "Reliable timing takes volume: the team has run __500+ chameleon reactions__ to pin the data down, and a single biased run can throw off the curve. Working on a project team taught me to follow PPE and safety rules with strong bases, split work across people running trials in parallel, and research other reactions when one isn’t enough, which is why we added saponification and the traffic light reaction. I also learned how a wavelength detector is put together, from the light source and collimator to the sensor that reads the color.",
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
      blurb: "Autoclave, manage lab shipping, restock, prepare LB batches.",
      summary: "Keeping a working HIV research lab running safely, from biosafety to inventory.",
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
      blurb: "Ported MRI segmentation software and wrote user guides.",
      summary: "Turned a Windows-only MRI research tool into a web app and wrote the guide new researchers learn it from.",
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
      blurb: "Translated 15 books for foreign elementary school students.",
      summary: "Translated and published 15 curriculum books for elementary students learning in a new language.",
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

  // Hobbies use the same fields as above, plus:
  // stat:  { value, label } the big number on the card, e.g. { value: "V4", label: "best climb" }
  // { todo: "..." } inside a body list shows a dashed "To fill in" note.
  //        Replace each one with your own words, then delete it.
  hobbies: [
    {
      id: "basketball",
      tagline: "Hobby",
      title: "Basketball",
      blurb: "Recreationally with friends.",
      stat: { value: "Pickup", label: "with friends" },
      image: "",
      facts: [
        ["How often", "To fill in"],
        ["Where", "To fill in"],
      ],
      sections: [
        { h: "How I got into it", body: [{ todo: "When did you start playing, and who got you into it?" }] },
        { h: "How I play now", body: [
          "I play recreationally with friends.",
          { todo: "Where do you usually play (intramurals, a campus gym, a court back home)? What position or role do you end up in?" },
        ] },
        { h: "What it’s taught me", body: [{ todo: "One or two sentences on what basketball gives you, on or off the court." }] },
      ],
      gallery: [],
    },
    {
      id: "weightlifting",
      tagline: "Hobby",
      title: "Weightlifting",
      blurb: "5 years. Love coaching my peers.",
      stat: { value: "5 yrs", label: "of lifting" },
      image: "",
      facts: [
        ["Lifting since", "About 5 years"],
        ["Training split", "To fill in"],
      ],
      sections: [
        { h: "How I got into it", body: [{ todo: "What got you started 5 years ago?" }] },
        { h: "Coaching my peers", body: [
          "Over five years of lifting, the part I’ve come to love most is coaching my peers.",
          { todo: "Who have you coached, and what do you usually help them with (form, programming, sticking with it)? A specific person or moment works well here." },
        ] },
        { h: "Numbers", body: [{ todo: "Optional: any lifts or milestones you’re proud of (for example squat, bench, deadlift). Leave this section out if you’d rather not share numbers." }] },
      ],
      gallery: [],
    },
    {
      id: "climbing",
      tagline: "Hobby",
      title: "Rock Climbing",
      blurb: "Relatively new. Best climb is a V4.",
      stat: { value: "V4", label: "best climb" },
      image: "",
      facts: [
        ["Started", "To fill in"],
        ["Best climb", "V4"],
        ["Where", "To fill in"],
      ],
      sections: [
        { h: "How I got into it", body: [
          "I’m still relatively new to climbing.",
          { todo: "When did you start, and which gym or crag do you climb at?" },
        ] },
        { h: "My first V4", body: [{ todo: "Tell the story of sending your best climb: how many tries, what the hard move was." }] },
        { h: "What’s next", body: [{ todo: "Your next goal, for example your first V5 or climbing outdoors." }] },
      ],
      gallery: [],
    },
    {
      id: "skiing",
      tagline: "Hobby",
      title: "Skiing",
      blurb: "Every winter, still trying to get my first black diamond.",
      stat: { value: "0", label: "black diamonds, so far" },
      image: "",
      facts: [
        ["When", "Every winter"],
        ["Favorite mountain", "To fill in"],
      ],
      sections: [
        { h: "Every winter", body: [
          "I ski every winter, and I’m still working toward my first black diamond.",
          { todo: "Where do you usually go, and who do you go with?" },
        ] },
        { h: "Chasing the black diamond", body: [{ todo: "What’s stopping you so far, and what are you working on to get there?" }] },
      ],
      gallery: [],
    },
    {
      id: "piano",
      tagline: "Hobby",
      title: "Piano",
      blurb: "Returning after 2 years, playing songs I enjoy.",
      stat: { value: "2 yrs", label: "away, now back" },
      image: "",
      facts: [
        ["Playing since", "To fill in"],
        ["Currently learning", "To fill in"],
      ],
      sections: [
        { h: "Coming back to it", body: [
          "After two years away, I’m back at the piano, this time playing songs I actually enjoy.",
          { todo: "How long did you play before the break, and what brought you back?" },
        ] },
        { h: "What I’m playing", body: [{ todo: "A few songs you’re learning or love playing. A short video would be great here." }] },
      ],
      gallery: [],
    },
    {
      id: "food",
      tagline: "Hobby · on Beli",
      title: "Food Blogging",
      blurb: "Ranked over 90 restaurants and top 5% in Copenhagen on Beli.",
      stat: { value: "90+", label: "restaurants ranked" },
      image: "",
      facts: [
        ["Restaurants ranked", "90+"],
        ["Beli ranking", "Top 5% in Copenhagen"],
      ],
      links: [],
      sections: [
        { h: "How I rank", body: [
          "I’ve ranked over 90 restaurants on Beli and am in the top 5% of reviewers in Copenhagen.",
          { todo: "How did you start, and how do you decide where a place lands in your rankings?" },
        ] },
        { h: "My top picks", body: [{ todo: "Your top 3 to 5 restaurants, with one line each on what to order." }] },
        { h: "Beli link", body: [{ todo: "Paste your Beli profile link if you want a button to it at the top of this page." }] },
      ],
      gallery: [],
    },
  ],
};
