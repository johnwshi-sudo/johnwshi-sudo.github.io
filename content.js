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
// cardImage: optional different picture for the home-page card (4:3)
// facts:    small label/value pairs at the top of the detail page (dates go here)
// links:    buttons on the detail page
// sections: the write-up. Each has a heading `h` and a `body` list where
//           "a string" is a paragraph and { list: [...] } is a bullet list
// gallery:  extra photos at the bottom ({ src, caption }; whole: true shows it uncropped)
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
      title: "Underwriting Assistant for Invest Detroit",
      blurb: "Software that analyzes client financials for Invest Detroit, a Michigan lender.",
      summary: "Software that takes in a borrower’s financial documents and drafts an Investment Summary in minutes instead of about 17 days, passing 99.97% of its checks.",
      image: "images/invest-detroit-summary.jpg",
      facts: [
        ["When", "Oct – Nov 2026"],
        ["Client", "Invest Detroit (a Michigan community development lender), Credit Department"],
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
      summary: "Alginate beads that release flavor, vitamins and electrolytes into a water bottle, so the drinker chooses their dose by how many beads they add. Two phases of lab work took us from a first prototype to a sized serving, a production process and a price.",
      image: "images/alginate-2.jpg",
      video: "images/alginate.mp4",
      videoCaption: "Lab 1: a syringe pump drips the alginate mix into the stirred calcium chloride bath. The beads are pink because this was before we switched to blue dye.",
      facts: [
        ["When", "Sep – Dec 2026"],
        ["Team", "J. Shi and four teammates (Research with Respect)"],
        ["My role", "Hands-on in every lab, the analysis, both reports and the market study"],
        ["Methods", "Alginate gelation, syringe pump, UV-Vis spectrophotometry, serial dilution, ImageJ"],
        ["Product name", "Sipple™: your drink, your dose"],
      ],
      links: [
        { label: "Phase 1 report (PDF)", url: "docs/alginate-phase1-report.pdf" },
        { label: "Phase 1 slides (PDF)", url: "docs/alginate-phase1-slides.pdf" },
        { label: "Phase 2 executive summary (PDF)", url: "docs/alginate-phase2-summary.pdf" },
        { label: "Phase 2 slides (PDF)", url: "docs/alginate-phase2-slides.pdf" },
      ],
      sections: [
        {
          h: "The problem",
          body: [
            "Nearly 80% of working Americans say they don’t drink enough water. People who flavor or supplement their water get almost no control over flavor strength or dose. Pre-mixed drinks lock you into one formula and generate a lot of single-use plastic (the US produced about 14.5 million tons of plastic packaging in 2019 and recycled only 2.4 million). Taking several separate supplement pills leads to __pill fatigue__, and people stop taking them.",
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
          h: "Phase 1 results",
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
          h: "Phase 1: what went wrong and how we fixed it",
          body: [
            { list: [
              "__Vitamin B12 turned our first beads pale pink__, too faint for the spectrophotometer to read. We added FD&C Blue 2 dye so release could actually be measured.",
              "After a week in storage, __the flavoring solution had lost its smell__ and we suspected spoilage. Rather than test questionable beads, we remade the whole batch from scratch in Lab 2.",
              "__Vitamin D didn’t dissolve.__ Solid particles in the liquid could scatter light and throw off absorbance readings, so we flagged it for the edible Phase 2 formula.",
              "We ran out of glucose for the triple batch and used 1.3 g instead of 3 g. We judged it wouldn’t meaningfully change bead porosity and documented it.",
              "__Curing times overlapped.__ All beads were dripped in one large, untimed batch over several minutes and left in the calcium bath the whole time, so they started curing the moment they were dropped, long before any timer. A bead labeled “5 minutes” may have cured longer than one labeled “15 minutes,” which is the most likely reason the 15-minute beads released the most. We split the batch into thirds to even it out, and for Phase 2 we __drop a set number of beads first, then start the timer__, pulling beads out of the syringe pump stream every 30 seconds.",
              "__Most absorbance readings fell below 0.2__ (only 13 of 45 reached it), where the spectrophotometer is unreliable. Phase 2 put __ten beads in 5 mL__ of water instead of three in 1.5 mL to push readings up.",
              "The dye wasn’t at the same concentration everywhere: the stored flavoring solution used 500 µg/mL, while the beads and standards used 300 µg/mL. Phase 2 uses __one dye concentration for both the standards and the beads__ so the curve applies directly.",
              "__We reused cuvettes__ and rinsed them with tap water between the 5- and 10-minute trials. Leftover water could dilute samples and its minerals can absorb light, which may have pulled those readings down. Phase 2 uses fresh cuvettes.",
              "Our diffusion times were too short to see the release level off. Phase 2 __added a 30-minute diffusion time__.",
              "The blue beads came out about 25% larger than our 0.03 mL target and slightly oval. In Phase 2 we __slowed the drip and the stirring__ to make them rounder (see the sphericity results below).",
            ] },
          ],
        },
        {
          h: "Phase 2: fixing the data",
          body: [
            "Phase 2 had one goal: __get reliable, consistent release data__ by fixing the biggest Phase 1 errors, then use it to size a real serving. We kept the same 2% alginate formula so the two phases could be compared.",
            { table: {
              caption: "What changed between phases",
              wrap: true,
              head: ["Problem in Phase 1", "Change in Phase 2"],
              rows: [
                ["Beads started curing at different times while dripping", "A syringe pump drips the beads, and we __pull beads out of the stream every 30 seconds__"],
                ["Rinsed, reused cuvettes could dilute samples", "A __new cuvette for every reading__"],
                ["Readings were too low to trust (3 beads in 1.5 mL)", "__10 beads in 5 mL__ of DI water"],
                ["Release hadn’t leveled off by 15 minutes", "Added a __30-minute__ diffusion time"],
                ["Beads came out oval and uneven", "Slower drip and slower stirring"],
              ],
            } },
            { h3: "Procedure" },
            "__Drip, collect, cure, diffuse, measure.__ The syringe pump dripped the alginate mix into 2% calcium chloride. We collected beads every 30 seconds and split them into 5-minute and 10-minute curing groups. For each trial, ten beads sat in 5 mL of DI water for 2.5, 5, 7.5, 10, 15 and 30 minutes, every condition __in triplicate__. We read absorbance at 610 nm and converted it to dye concentration with the Phase 1 standard curve (A = 0.236x + 0.0307, Beer–Lambert law).",
            { imgs: [
              { src: "images/alginate-p2-setup.jpg", caption: "Syringe pump, stir plate, strainer and timer" },
              { src: "images/alginate-p2-tube.jpg", caption: "Ten beads per tube, ready to diffuse" },
            ] },
          ],
        },
        {
          h: "Phase 2 results",
          body: [
            { h3: "Release over time" },
            { table: {
              caption: "Average absorbance at 610 nm (10 beads in 5 mL, n = 3)",
              head: ["Diffusion time", "Abs, 5-min cure", "Abs, 10-min cure", "Dye %, 5-min", "Dye %, 10-min"],
              rowHead: true,
              rows: [
                ["2.5 min", "0.147", "0.114", "0.49", "0.35"],
                ["5 min", "0.195", "0.159", "0.70", "0.54"],
                ["7.5 min", "0.224", "0.169", "0.82", "0.59"],
                ["10 min", "0.229", "0.195", "0.84", "0.70"],
                ["15 min", "0.281", "0.218", "1.06", "0.79"],
                ["30 min", "0.334", "0.262", "1.28", "0.98"],
              ],
              note: "Dye % is the concentration as a percent of the dye stock: (A − 0.0307) ÷ 0.236.",
            } },
            { img: "images/alginate-p2-release-chart.jpg", caption: "Phase 2 release curves. Unlike Phase 1, __every average rises at every time step__." },
            { list: [
              "__Release rose at every time step__ for both curing times. The Phase 1 curves dipped and crossed; these don’t.",
              "The __5-minute cure released the most__ and the 10-minute cure the least at all six times, the trend we expected (a longer cure makes a tighter gel).",
              "Absorbance rose almost exactly with the __natural log of time__: R² = 0.983 for the 5-minute cure and 0.992 for the 10-minute cure.",
              "Release was __still climbing at 30 minutes__, so we still don’t know when the beads are fully spent.",
              "The error bars overlap at most times, so we can’t yet claim curing time changes release with statistical confidence.",
            ] },
            { img: "images/alginate-p2-ln-fit.jpg", caption: "Absorbance against ln(time). 5-min cure: A = 0.075 ln t + 0.073 (R² = 0.983). 10-min cure: A = 0.059 ln t + 0.059 (R² = 0.992)." },
            { h3: "Rounder, more consistent beads" },
            "We dropped the drip speed from 1 mL/min to __0.6 mL/min__, used a narrower beaker and slowed stirring to __50 rpm__. Measured in ImageJ, the 5-minute beads came out almost perfectly round.",
            { table: {
              caption: "Bead shape, Phase 1 vs Phase 2",
              head: ["", "Phase 1 (blue)", "Phase 2 (5-min cure)"],
              rowHead: true,
              rows: [
                ["Roundness (length ÷ width)", "1.101", "__1.004__ ± 0.030"],
                ["Mean diameter", "0.416 cm", "0.380 cm"],
                ["Surface area SD", "3.95 mm²", "__1.32 mm²__"],
              ],
              note: "Phase 2: 14 beads measured. Average surface area 45.2 mm². 1.000 would be a perfect sphere.",
            } },
            { img: "images/alginate-p2-sphericity.jpg", caption: "Phase 2 beads lined up against a ruler for ImageJ measurement." },
          ],
        },
        {
          h: "Sizing a serving",
          body: [
            "A first test ratio of two beads per mL would mean __1,000 beads in a 500 mL bottle__, holding about 9,500 IU of vitamin D. That’s more than twice the 4,000 IU daily upper limit, so we sized the serving from the nutrition targets instead.",
            { list: [
              "Each bead holds about __9.5 IU of vitamin D__ (0.038 mL × 15,000 IU ÷ (3 × 20 mL), since one third of each bead is flavoring solution).",
              "Using the dye as a stand-in, the 5-minute beads released about __42% of their load in 15 minutes__ (31% for the 10-minute beads), so each bead actually delivers about 4.0 IU.",
              "To deliver the recommended 600 IU: 600 ÷ (9.5 × 0.419) ≈ 151, rounded to __150 beads (5.7 mL)__ per 500 mL bottle.",
              "That serving holds 1,425 IU of vitamin D in total, 36% of the upper limit, and supplies __75% of the FDA Daily Value__.",
              "It also carries about 50× the 2.4 mcg daily B12 recommendation. B12 has no established upper limit, but we flagged it.",
            ] },
            "These are estimates from dye release. Before production, each nutrient’s release has to be measured directly, and the taste at 150 beads is still untested.",
          ],
        },
        {
          h: "Scaling up: the process flow",
          body: [
            "To show how Sipple could be made at scale, we designed a five-step production process. The key ideas are __curing every bead for the same time__ (the problem that wrecked our Phase 1 data) and __recycling the curing baths__ to cut cost.",
            { img: "images/alginate-process-flow.jpg", caption: "Production process flow diagram: preparation, formation, curing, rinsing and storage." },
            { list: [
              "**1. Preparation.** Mix the flavoring solution (salt, glucose, B12, D3, blue raspberry flavoring, food coloring), then blend it 1:2 with sodium alginate.",
              "**2. Formation.** An __array of nozzles__ drips the mix into a 2% calcium lactate + flavoring bath. Beads are strained right after forming so they don’t start curing early.",
              "**3. Cure.** Beads collect in a container. When it’s full, the whole batch drops into a second 2% calcium lactate bath together, so __every bead cures evenly__.",
              "**4. Rinse.** Beads are rinsed after curing.",
              "**5. Storage.** Finished beads are kept in 0.2% calcium lactate + flavoring so they don’t keep curing or leak, then packaged.",
              "Both curing baths are __stored and recycled__ between batches.",
            ] },
            "Calcium lactate replaces the lab’s calcium chloride because the final product has to be food-grade.",
          ],
        },
        {
          h: "Market and cost",
          body: [
            "The global water enhancement market is about __$4.25 billion in 2026__ and projected to reach $6.65 billion by 2031. We targeted three groups: __people who skip plain water__, __active students and athletes__ who want to adjust flavor and electrolytes, and __supplement users__ who want fewer pills.",
            { table: {
              caption: "Competitors",
              wrap: true,
              head: ["Product", "Price per serving", "What the buyer gets"],
              rowHead: true,
              rows: [
                ["MiO drops", "$0.16", "Flavor, no sodium"],
                ["MiO Hydrate", "$0.25", "Flavor, electrolytes, B vitamins"],
                ["Liquid I.V.", "$1.56", "Powder mix, 500 mg+ sodium, B12, no vitamin D"],
                ["**Sipple (ours)**", "**$0.75** (proposed)", "Flavor, vitamins D and B12, about 5 mg sodium"],
              ],
              note: "Our gap: __none of these deliver vitamin D__, and none let you pick your dose.",
            } },
            { table: {
              caption: "Ingredient cost per serving (150 beads, retail prices, curing bath reused)",
              head: ["Ingredient", "Amount", "Cost"],
              rowHead: true,
              rows: [
                ["Sodium alginate", "0.114 g", "$0.016"],
                ["Blue raspberry flavoring", "0.143 mL", "$0.024"],
                ["Vitamin B12 (1% powder)", "0.029 g", "$0.011"],
                ["Vitamin D3", "0.29 tablet", "$0.036"],
                ["Calcium lactate", "0.57 g", "$0.114"],
                ["Glucose", "0.12 g", "$0.002"],
                ["Salt", "0.029 g", "under $0.001"],
                ["**Total**", "", "**about $0.20**"],
              ],
              note: "If the curing bath is thrown out after every batch instead, cost rises to about $0.57 per serving.",
            } },
            "We proposed __$0.75 per serving__, between MiO Hydrate and Liquid I.V., sold as a 7-pack for $5.25 or a 28-serving subscription for $21.00. That leaves about $0.18 to $0.55 per serving for packaging, labor, shipping, equipment and profit.",
            "For promotion we named it __Sipple (“your drink, your dose”)__ and made two TikToks aimed at younger buyers: a product-style ad and a meme. Once the beads are food-safe, samples at campus gyms and events would be the next step.",
          ],
        },
        {
          h: "Phase 2: what went wrong",
          body: [
            { list: [
              "__Readings were still low.__ 17 of 36 readings stayed below 0.2 absorbance, better than Phase 1 but still where the spectrophotometer is least precise. Next time: more beads per sample, aiming for 0.2 to 0.8.",
              "__One 5-minute trial read low at nearly every time point__, and the spread between trials was larger than in Phase 1, which is why the error bars overlap.",
              "__No plateau.__ Release was still rising at 30 minutes, so the time to full release is still unknown. Next time: run until absorbance levels off.",
              "__Dye isn’t the nutrient.__ All dosing is based on dye release, which may not match how vitamins diffuse. Each nutrient needs its own measurement.",
            ] },
          ],
        },
        {
          h: "Conclusion",
          body: [
            "The beads work, and the data now behaves: release rises predictably with the log of time, and __the 5-minute cure releases fastest__, so it’s the one to manufacture. We recommend __about 150 beads per 500 mL bottle__, releasing roughly 600 IU of vitamin D in 15 minutes, for about $0.20 in ingredients.",
            "Before Sipple could be sold, it still needs a food-grade version (food-grade alginate and calcium lactate) tested for taste and texture at 150 beads, direct nutrient-release measurements, and real packaging and shipping costs.",
          ],
        },
        {
          h: "What I learned",
          body: [
            "Phase 1 taught me that a result is only as good as the procedure behind it: one untimed step (curing) made our whole dataset point the wrong way. Phase 2 was the payoff of going back, naming every error, and fixing them one at a time. I also got to take a lab result all the way to a business case, turning absorbance readings into a serving size, a production process, a cost per serving and a price.",
          ],
        },
      ],
      gallery: [
        { src: "images/alginate-strainer.jpg", caption: "Blue beads straining after curing" },
        { src: "images/alginate-1.jpg", caption: "Finished beads drying" },
        { src: "images/alginate-racks.jpg", caption: "Diffusion samples, 45 in all" },
        { src: "images/alginate-p2-beads.jpg", caption: "Phase 2 beads, ready for diffusion testing" },
      ],
    },

    {
      id: "minesweeper",
      tagline: "2nd place, VergeSci Science Fair",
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
              "Two boards up to 18×18 had to fit in the Uno’s small SRAM, and memory use affected both upload and game speed. I stored the boards as one-byte integers and had to think about memory in every function.",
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
            "We built Asterion within 24 hours. Before we could split the work, I had to get everyone set up: I showed teammates how to connect their folders to VS Code and VS Code to coding agents, how to write __clear prompts and have the AI check and iterate on its own work__, and the full GitHub workflow, from navigation and security to merging one project with multiple collaborators.",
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
            "The optics work. The photo below shows what the rainbow looks like when a prism splits white light. I don’t have a photo of the spectrum inside the final printed housing, because holding the light source, housing and prism in alignment while taking the picture is a two-person job, and I built this alone. What’s missing is the detector and calibration needed to turn that spectrum into real absorbance numbers, so __I don’t have measurements or conclusions to report yet__. I’ve put the project on hold while I focus on lab research, and I’m keeping it here because of what building it taught me.",
            { imgs: [
              { src: "images/spectro-rainbow.jpg", caption: "What the rainbow looks like when a prism splits white light" },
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
      summary: "Keeping an HIV research lab at Michigan Medicine sterile, stocked and running, from the autoclave to the agar plates.",
      image: "images/collins-lab.jpg",
      video: "images/collins-agar-pour.mp4",
      videoCaptions: "images/collins-agar-pour.vtt",
      videoPoster: "images/collins-agar-pour-poster.jpg",
      videoCaption: "My supervisor teaching me to pour LB agar plates next to a Bunsen burner. Muted, with captions.",
      facts: [
        ["When", "Oct 2026 – Present"],
        ["Where", "Michigan Medicine, Ann Arbor"],
        ["Research area", "HIV, the Nef protein"],
        ["Tools", "Autoclave, biosafety cabinets, FileMaker, flow cytometer upkeep"],
      ],
      sections: [
        {
          h: "What is Collins Lab?",
          body: [
            "Collins Lab is an HIV research lab in Michigan Medicine. Each researcher has their own project, but they share one theme: understanding the __mechanics behind HIV, specifically the Nef protein__ it produces.",
            "Nef is a big part of what __keeps HIV hidden from the body’s immune system__. Much of the lab’s work is finding compounds that lower how much Nef is made or weaken what it does.",
          ],
        },
        {
          h: "What I do",
          body: [
            "My job is to keep the lab running so the researchers can focus on research. Day to day, that means:",
            { list: [
              "Running the __autoclave to sterilize__ lab equipment and waste",
              "Preparing __LB agar plates__ for growing and isolating cells with specific traits",
              "Disposing of biohazardous HIV cell culture waste under __bloodborne pathogen and biosafety protocols__",
              "Restocking water, bleach and Contrad solutions for the __flow cytometer__",
              "Logging every shipment in __FileMaker, the lab’s inventory system__",
              "Stocking test tubes, flasks, pipette tips and other supplies",
            ] },
          ],
        },
        {
          h: "Making LB agar plates",
          body: [
            "LB agar is LB (lysogeny broth, the nutrients) mixed with agar (the gel that sets it), and it’s what bacteria are grown on. The lab uses the plates to grow and isolate cells, so __a single contaminant can ruin someone’s experiment__. I was surprised by how far the lab goes to keep them clean, further than any lab I’d worked in before.",
            { list: [
              "**No spatulas.** Normally you’d scoop the broth powder with a spatula. Here it’s poured straight into the weigh boat, so a spatula can’t carry anything in.",
              "**The autoclave does the mixing.** Instead of stirring the broth powder in by hand, the bottle goes into the autoclave, which __dissolves it evenly and sterilizes it in the same step__.",
              "**Pour by a flame.** A Bunsen burner is lit next to the plates. The rising hot air creates a small __“sphere of sterility”__ that keeps airborne particles from settling.",
              "**Don’t reach over the plates.** While the agar sets, nobody moves their arms above the open plates, and you even __limit your breathing__ over them. That one caught me off guard.",
            ] },
            { img: "images/collins-agar-plates.jpg", caption: "A full bench of LB agar plates I poured, left to set with their lids beside them." },
            "Once the plates set at room temperature, they’re stored in the __cold room__. Later, the lab adds the antibiotic __carbenicillin__ so that only bacteria carrying a resistance gene can grow, which is how cells with the desired trait get selected.",
            "My supervisor taught me the whole process. The video at the bottom of this page shows it.",
          ],
        },
        {
          h: "Shipping, storage and EHS rules",
          body: [
            "Every delivery gets logged. I find the shipping label or packing slip, look up its __PO number in FileMaker__, and mark it received with the date and my initials. Then each item goes where it belongs: the cold room, tissue culture, or the shelves.",
            "Shelving has its own rules:",
            { list: [
              "__EHS (Environmental Health and Safety)__ requires boxes to stay more than 18 inches below the ceiling.",
              "Newer stock goes in the back or higher up, so the __oldest items always get used first__. That means taking everything off the shelf each time a shipment arrives.",
            ] },
          ],
        },
        {
          h: "Safety protocols I follow",
          body: [
            { list: [
              "**Tissue culture:** a fresh lab coat and gloves, and work only inside __biosafety cabinets__.",
              "**Biohazard waste:** bags tied tight, wrapped in autoclave tape and labeled with the lab’s sticker.",
              "**Autoclaving:** autoclave tape on every load, an indicator sheet in the middle, and pipette boxes and Eppendorf tubes __left slightly open so steam can get in__ and sterilize them.",
              "**Benches:** sprayed with 70% ethanol before every use.",
              "**Flow cytometer:** refill procedures for its fluids.",
              "**Autoclave handling:** avoiding burns from the heat and steam, and running it correctly.",
            ] },
          ],
        },
        {
          h: "What I’ve learned",
          body: [
            "Working in a high-level lab taught me how it runs day to day: __standard operating procedures (SOPs)__, controlling contamination, biohazard safety, and keeping inventory straight. I now know the protocols for tissue culture, the cold room and biosafety cabinets.",
            "More personally, it’s given me my first real look at __pharmaceutical research__, which is what I’m most curious about right now. I’ve met a lot of inspiring researchers, and I’ll always have this lab as my baseline for what pharma research looks like.",
          ],
        },
      ],
    },
    {
      id: "bu-lab",
      tagline: "Boston University · Research Assistant",
      title: "AI Computer Vision Lab",
      blurb: "Ported MRI segmentation software and wrote user guides.",
      summary: "Rebuilt a Windows-only knee MRI research tool as a web app, so researchers on any computer can measure the lesions used to track osteoarthritis.",
      image: "images/bu-lab.jpg",
      facts: [
        ["When", "Jun – Aug 2026"],
        ["Where", "Boston University AI Computer Vision Lab"],
        ["Built with", "Node.js, File System Access API, Render, Codex (AI coding agent), GitHub"],
        ["Image data", "DICOM and BMP knee MRI slices"],
      ],
      links: [
        { label: "Project preview", url: "https://docs.google.com/document/d/e/2PACX-1vQvvxqmlNaHqeQA8n7FFD7bW8Ss30ESVPS_HuPlcToyG4Xd0_EN4lhYPHLqjusmIw/pub" },
      ],
      sections: [
        {
          h: "The tool",
          body: [
            "Osteoarthritis wears down the knee over years. One way researchers track it is by measuring __bone marrow lesions (BMLs)__: bright, swollen areas inside the bone that show up on MRI. If a BML grows between visits, the disease is likely progressing.",
            "The lab’s tool, __BML Unified__, measures them. A knee MRI isn’t one picture but a stack of thin slices (often about 37). Most scans come as __DICOM__ files (Digital Imaging and Communications in Medicine), the standard format for medical images. Each DICOM file stores the slice’s pixel brightness values plus information about the scan.",
            "A researcher scrolls through the slices, picks the femur, tibia or patella, and draws a rough outline around a lesion. The software then finds the lesion’s exact edge and calculates its size.",
            { img: "images/bu-lab-measure-guide.jpg", caption: "How a measurement works: the researcher’s rough outline (outer) guides the software, which calculates the real BML boundary (inner)." },
          ],
        },
        {
          h: "How it works inside",
          body: [
            { list: [
              "**Bone range.** The researcher first marks where each bone starts and ends in the stack (femur/tibia start and end, patella start and end), so measurements stay on the right slices.",
              "**Brightness threshold.** BMLs are brighter than healthy marrow. Within the outline, the software reads each pixel’s brightness from the DICOM data and compares it to a __threshold__ for that bone.",
              "**Flood fill.** Starting from the lesion, a __flood-fill algorithm__ spreads to neighboring pixels that pass the threshold, the way a paint bucket fills a shape, and stops at the lesion’s edge. The filled area is the BML.",
              "**Adjusting.** Keys 1 and 2 grow or shrink the result by changing the threshold, and clicking a bright false area removes it. The threshold carries over to nearby slices.",
              "**Contrast.** For DICOM images, dragging on the image adjusts window and level (brightness and contrast), which makes faint lesions easier to see.",
              "**Saving.** Each knee and visit saves to a text file (BML_<knee ID>_<visit>.txt), and reopening a folder restores the saved outlines.",
            ] },
          ],
        },
        {
          h: "Problems and how I fixed them",
          body: [
            "I led QA and UX testing, working with PhD researchers and faculty and testing on __confidential patient MRI__ data. Bugs ranged from small frontend issues, like a user being able to edit the page itself, to the software’s __image recognition degrading over time__. The biggest problems, and what I did about each:",
            { h3: "1. Mac users were locked out" },
            "**Problem:** the original tool was a Windows-only .exe. Anyone on a Mac couldn’t run it, and even on Windows it triggered a “Windows protected your PC” security warning because it was unsigned in-house software.",
            "**Fix:** I rebuilt it as a __web app__ that runs in any browser. I used an AI coding agent (Codex) in VS Code to port the code into a GitHub repo, with a __Node.js backend deployed on Render__.",
            { imgs: [
              { src: "images/bu-lab-windows-warning.jpg", caption: "Before: the Windows-only app, and the warning it triggered" },
              { src: "images/bu-lab-home.jpg", caption: "After: the web app with a scan loaded" },
            ] },
            { h3: "2. Every update meant a new Dropbox" },
            "**Problem:** the desktop version was shared as a folder download. Every time the software changed, someone had to __package and share a new Dropbox__, and researchers had to replace their copy.",
            "**Fix:** with the web app, an update is just __a change merged on GitHub__. It redeploys, and everyone is on the newest version the next time they open the page.",
            { h3: "3. Loading the scans" },
            "**Problem:** the first web build depended on a paid API key just to load the MRI images. Even once they loaded, the mouse wheel no longer scrolled from one slice to the next like it did on desktop.",
            "**Fix:** I removed the dependency so the browser reads the scans itself, and restored __mouse-wheel slice navigation__ (Ctrl + wheel zooms).",
            { h3: "4. Drawing an outline was nearly impossible" },
            "**Problem:** once you started an outline, it __followed the cursor forever__ with no way to finish it.",
            "**Fix:** outlines are now polygons. __Left-click places each corner, right-click closes it__ and runs the calculation.",
            { img: "images/bu-lab-drawing.jpg", caption: "Drawing a polygon outline around a lesion on the tibia." },
            { h3: "5. The flood fill grabbed the wrong pixels" },
            "**Problem:** the first web version filled __every pixel at or below the target brightness__, not just the connected lesion, so measurements came out far too large.",
            "**Fix:** I reworked the fill to only spread through connected pixels inside the outline that pass the threshold, then used the AI agent over many rounds of testing on __hundreds of de-identified DICOM scans__ to refine it. Many of those scans came with reference data marking exactly which pixels belong to each BML, which gave the estimates something concrete to be checked against. The estimates ended up __visually more accurate__ than the old desktop version.",
            { img: "images/bu-lab-marked.jpg", caption: "Three calculated BMLs, one per bone, each in its own color." },
            { h3: "6. Keeping patient data private" },
            "**Problem:** patient MRI scans can’t be uploaded to an outside server, but a web app normally works by uploading files.",
            "**Fix:** I used the browser’s __File System Access API__, so the app reads scans straight from the researcher’s own folders and they never leave the computer. The site also __wipes its data every time it’s reopened__, so nothing is stored online.",
            { h3: "7. Getting data out" },
            "**Problem:** researchers need results in a usable form, under the lab’s patient-data privacy rules.",
            "**Fix:** the export tools __summarize every measurement into one Excel sheet__ and organize the MRI files into __folder branches__ by knee ID, visit and bone (femur, tibia, patella).",
            { whole: true, imgs: [
              { src: "images/bu-lab-folder-layout.jpg", caption: "The folder layout the tool expects: knee ID, then visit, then image slices" },
              { src: "images/bu-lab-tools.jpg", caption: "Toolbar for summarizing and organizing file data" },
            ] },
          ],
        },
        {
          h: "Rewriting the onboarding",
          body: [
            "Since I led testing and knew the tool inside out, I rewrote the lab’s outdated onboarding. I wrote a __13-page user manual__ with labeled screenshots, tips and a troubleshooting table, and recorded a __13-minute video__ walking through setup (including the Python packages the tools need), the full workflow and common fixes. Both are now used to train new researchers.",
          ],
        },
        {
          h: "What I learned",
          body: [
            { list: [
              "**Software for medical research.** My first large-scale software project in the medical field, including handling confidential data under privacy protocols.",
              "**GitHub and agentic coding.** Using GitHub to build and ship a web app, connecting VS Code to a coding agent, and prompting it to port, test and improve real code.",
              "**How the tool works.** Not just prompting: I learned the internals myself, including DICOM processing, thresholds and the flood-fill algorithm.",
              "**How a research lab runs.** The professor set direction, researchers worked independently, and we met later in the week to review progress. Working alongside PhD students and faculty showed me what building formal research software looks like.",
            ] },
          ],
        },
      ],
      gallery: [
        { src: "images/bu-lab-opening-app.jpg", caption: "The web app when it first opens" },
      ],
    },
    {
      id: "mandarin-books",
      tagline: "Leadership · Head proofreader and publisher",
      title: "Mandarin Translation Book Initiative",
      blurb: "Translated 15 books for foreign elementary school students.",
      summary: "Translated and narrated 15 curriculum books in Mandarin, so incoming Mandarin-speaking students at a local elementary school could follow along with the same books as their classmates.",
      image: "images/mandarin-students.jpg",
      imageCaption: "Our team with the finished books at Miller Elementary. Photo: Melissa Boylan, WA Ghostwriter.",
      facts: [
        ["When", "Jan – Apr 2025"],
        ["For", "Rita E. Miller Elementary School, Westford, MA"],
        ["Team", "About 10 Westford Academy students"],
        ["My role", "Head proofreader and publisher"],
      ],
      links: [
        { label: "WA Ghostwriter article", url: "https://waghostwriter.com/108468/features/a-story-they-can-understand-bringing-mandarin-into-classrooms/" },
      ],
      sections: [
        {
          h: "Overview",
          body: [
            "A local elementary school, Rita E. Miller School, had a lot of incoming __Mandarin-speaking students__. Because they didn’t understand English as well yet, they often __couldn’t follow along with the curriculum__ or read the same books as the other kids.",
            "To fix this, a group of friends and I at Westford Academy teamed up with our language department to translate these essential books into Mandarin.",
          ],
        },
        {
          h: "Workflow",
          body: [
            "The team was about 10 students with very different levels of Mandarin, so after planning together we split into roles:",
            { list: [
              "**Transcribers** copied each book’s text into a Google Doc.",
              "**Translators** (about two-thirds of the team) translated the text into Mandarin, with readable __Pinyin__.",
              "**Readers** narrated each book on camera while a teammate flipped the real pages.",
              "**Quality and leads** rewatched and double-checked every video, organized the files, and kept in touch with the elementary school.",
            ] },
            "The goal was for each video to feel __like the student was reading the book themselves__. Finished videos were uploaded to Google Drive and sent to the school.",
          ],
        },
        {
          h: "What I did",
          body: [
            "I played a lot of roles and came up with some of the guidelines the team followed. As the team’s __publisher and proofreader__:",
            { list: [
              "Translated __about 5 of the 15 books__ and double-checked the translations of every book.",
              "Recorded 2 of the books, and rewatched every video to make sure it was good enough for the students.",
              "Built the original __Google Drive system__, and worked with teammates on the __QR-code system__ printed on the physical books.",
              "Made the __master Excel tracker__ listing every book, its stage in the process, and who was doing what. Before each work day I assigned everyone’s tasks so we could work efficiently when we got together.",
              "Organized __weekly team meetings__ so everyone was up to date on the newest plans and systems.",
            ] },
          ],
        },
        {
          h: "Problems and how we fixed them",
          body: [
            { list: [
              "**Students shouldn’t have to navigate Google Drive.** A kindergartener can’t find a file in a Drive folder, so we put a __QR code on each physical book__ that opens its recording directly.",
              "**Watching on a tablet would single kids out.** If the Mandarin speakers watched videos while everyone else read paper books, it would feel odd in a group. We linked the QR codes to __audio__, so they could listen while __holding the same physical book__ as their classmates.",
              "**Using AI to translate.** Some of the team wanted AI translation. I felt that wasn’t right for books meant for young kids, and the team moved to reading, translating and narrating everything by hand to keep the books human.",
            ] },
          ],
        },
        {
          h: "The impact",
          body: [
            "Our teacher, Ying Ma, saw two kindergarteners watch the videos for the first time. “They [were] super excited, because they heard the audio and saw the video at the same time… you can see the smiles on their faces,” she told the school paper. __“They feel as if this community has a special way to welcome [Mandarin speakers].”__",
            "One thing I’ll never forget is bringing the finished books to the elementary school and seeing the students’ faces the first time they heard them. The school is now continuing the effort in the language department, and the books will be used by incoming students for years.",
          ],
        },
        {
          h: "What I learned",
          body: [
            { list: [
              "**Bringing everyone’s ideas together.** Working with peers was harder than I expected because everyone had their own ideas. Fitting them all into one workflow was challenging but fun.",
              "**Ask for criticism.** I learned to ask directly what people didn’t like about the workflow. When I did, several problems I couldn’t see came out and got fixed.",
              "**Morale matters.** A teammate kept suggesting extra roles like page flipper and illustrator (for fun). I first said no, then realized it was lowering the team’s morale. I learned to say yes to ideas that do no harm, because a happier team stays productive longer.",
              "**Leadership.** Leading meetings and coordinating so many peers taught me a lot about leading a team. I met many of the school’s coordinators and got to make a real difference for foreign students in our community.",
            ] },
          ],
        },
      ],
      gallery: [
        { video: "images/mandarin-llama-llama.mp4", poster: "images/mandarin-llama-llama-poster.jpg", audio: true, caption: "Llama Llama Time to Share, narrated in Mandarin" },
        { video: "images/mandarin-umbrella.mp4", poster: "images/mandarin-umbrella-poster.jpg", audio: true, caption: "Umbrella, narrated in Mandarin" },
        { video: "images/mandarin-planted-a-tree.mp4", poster: "images/mandarin-planted-a-tree-poster.jpg", audio: true, caption: "We Planted a Tree, narrated in Mandarin" },
      ],
    },
    {
      id: "schoolhouse",
      tagline: "Volunteer tutoring · Schoolhouse.world",
      title: "SAT Tutor",
      blurb: "100% positive ratings across 18 sessions with students from 7 countries.",
      summary: "Tutored SAT Reading & Writing on Schoolhouse.world, a free peer-tutoring platform, with slideshows tailored to my students’ weak points and my own vocabulary flashcards.",
      image: "images/sat-portfolio.jpg",
      facts: [
        ["When", "Jul – Sep 2025"],
        ["Platform", "Schoolhouse.world (free peer tutoring)"],
        ["Reach", "18 sessions, 22 hours, 15 learners, 7 countries"],
        ["Ratings", "35 positive (100%)"],
      ],
      links: [
        { label: "Schoolhouse profile", url: "https://schoolhouse.world/u/660324" },
        { label: "Certification portfolio (PDF)", url: "docs/schoolhouse-portfolio.pdf" },
        { label: "SAT Words flashcards", url: "https://knowt.com/flashcards/a20dff50-0062-4527-982f-9ab1725d1540" },
      ],
      sections: [
        {
          h: "Overview",
          body: [
            "I tutored the __SAT Reading & Writing__ section through Schoolhouse, in a four-week bootcamp with two 75-minute sessions a week. I prepared for every session with __slideshows tailored to my students__ and adapted to their weaknesses. I also made a __140-word SAT vocabulary flashcard set__.",
            { table: {
              caption: "From my Schoolhouse certification portfolio",
              head: ["Tutoring hours", "Sessions hosted", "Countries reached", "Learners"],
              rows: [["22 (top 20%)", "18 (top 20%)", "7 (top 20%)", "15"]],
              note: "__100% positive ratings__ (35) and 16 “super helpful.” Most common feedback: good explanations (14), patient (13), interactive (11), friendly (11), fun (8).",
            } },
          ],
        },
        {
          h: "What I did",
          body: [
            "Every session followed a similar pattern: __demonstrate a key SAT technique__, work through sample questions together, then take a timed practice test and review it.",
            { list: [
              "**Tailored questions.** I picked sample questions based on the __weak points from each group’s previous practice test__.",
              "**Adapted slides.** I reworked every deck with my own grammar warm-ups, strategies and problems, and wrote __speaker notes for every slide and problem__ so sessions ran smoothly.",
              "**I do, we do.** I’d solve the first problem out loud, then the group solved the rest together, each person sharing their reasoning.",
              "**Energy on purpose.** I made my teaching enthusiastic on purpose. I believe people listen better when the teacher is energetic and genuinely interested.",
            ] },
            { whole: true, imgs: [
              { src: "images/sat-intro.jpg", caption: "My intro slide from day one" },
              { src: "images/sat-overview.jpg", caption: "The four-week plan" },
            ] },
          ],
        },
        {
          h: "Strategies I taught",
          body: [
            { list: [
              "**Information & Ideas:** annotate in your head, abbreviate what doesn’t matter, and skip unfamiliar words.",
              "**Craft & Structure:** annotate the passage in quick bullets and track positive or negative connotation.",
              "**Expression of Ideas:** for rhetorical synthesis, __don’t read the notes__ (99% of the time the question tells you what you need). For transitions, annotate both sides and name the relationship before looking at answers.",
              "**Standard English Conventions:** trust natural reading sense, spot independent vs dependent clauses, and watch for the “they” trick.",
              "**Test-wide:** answer every question (there’s no guessing penalty), eliminate wrong choices, and be __strict and specific__.",
            ] },
            { whole: true, imgs: [
              { src: "images/sat-fanboys.jpg", caption: "Grammar warm-up: FANBOYS and commas" },
              { src: "images/sat-pronouns.jpg", caption: "Grammar warm-up: pronouns" },
            ] },
            { whole: true, imgs: [
              { src: "images/sat-adaptive.jpg", caption: "How the digital SAT adapts after module 1" },
              { src: "images/sat-pacing.jpg", caption: "Pacing tips for Bluebook" },
            ] },
          ],
        },
        {
          h: "The flashcard set",
          body: [
            "Vocabulary was __the most common problem__ across my sessions. I’d felt it in my own SAT studying too: it almost seemed like you either knew a word or you didn’t. So I built a set of about 140 words that come up again and again, from words I knew, words others had heard of, and words I’d seen on practice tests. It’s been used by about 60 students.",
          ],
        },
        {
          h: "What I learned",
          body: [
            "I really wanted to help these students get through the SAT the way I did, so I tried to put real passion into every session. Teaching has always been fulfilling for me, and doing it for the SAT was a genuinely fun experience. I’m happy I could help fellow students, and I hope to keep teaching and tutoring in college.",
          ],
        },
      ],
      gallery: [
        { whole: true, src: "images/sat-minimize.jpg", caption: "Test-taking basics from week 1" },
        { whole: true, src: "images/sat-semicolons.jpg", caption: "Periods and semicolons" },
        { whole: true, src: "images/sat-brainstorm.jpg", caption: "Final review: students’ own strategies for transitions" },
      ],
    },
    {
      id: "tufts",
      tagline: "Volunteer · Tufts Medical Center",
      title: "Hospital Volunteer",
      blurb: "40 hours helping families through their loved ones’ surgeries.",
      summary: "Helped out with hospital maintenance and patient services in the family surgery waiting room at Tufts Medical Center.",
      image: "images/tufts-medical-center.jpg",
      imageCaption: "Tufts Medical Center, Boston. Photo: Tufts Medicine.",
      facts: [
        ["When", "Apr – Aug 2025"],
        ["Where", "Tufts Medical Center, Boston"],
        ["Hours", "40"],
        ["Post", "Family surgery waiting room, question desk"],
      ],
      sections: [
        {
          h: "Why I volunteered",
          body: [
            "This was mainly an __exploratory choice__. I was debating between engineering and a medical field, so I decided to volunteer at a local hospital to see what medicine looks like from a deeper point of view.",
          ],
        },
        {
          h: "What I did",
          body: [
            "Most of my time was spent at the __question desk in the surgery waiting room__, where I handled maintenance around the hospital, greeted patients, and answered questions and cared for the families waiting there.",
            { list: [
              "**Watching the status board.** The waiting room has a TV that tracks and notifies families of their patient’s __surgery status__. I made sure it stayed updated and kept track of it.",
              "**Calling the PACUs.** I phoned the Post-Anesthesia Care Units for updates, then passed them on to families.",
              "**Answering questions.** From where the blood lab is to where to park, I was the person families asked first.",
              "**Being a hospital helper.** I handed out hospital guides to anyone who needed one and tried to be __good morale__ in the waiting room and around the hospital.",
            ] },
          ],
        },
        {
          h: "What I took away",
          body: [
            "Volunteering at Tufts wasn’t a technical job, but it taught me a great deal about my career and focus.",
            { list: [
              "I got a much better sense of __what a hospital is like to work in__, and decided that working inside a hospital wasn’t truly for me.",
              "The __feeling I constantly got after helping people__ definitely was. I loved answering parking questions, updating families on their son or daughter’s surgery status, and just talking to learn about people’s pasts and situations.",
              "It opened my eyes to the world of healthcare and __solidified my decision to go into chemical engineering with a focus on pharmaceuticals__.",
            ] },
          ],
        },
      ],
    },
    {
      id: "wen-lab",
      tagline: "Upcoming · Multidisciplinary Design Program",
      title: "Wen Lab ImmuneDecoding",
      blurb: "Faculty research position supporting virus-like nanoparticle vaccines and immune profiling.",
      summary: "An incoming research position in Prof. Fei Wen’s lab at the University of Michigan, beginning January 13, 2027.",
      image: "images/wen-lab.jpg",
      cardImage: "images/wen-lab-card.jpg",
      facts: [
        ["Status", "Begins January 13, 2027"],
        ["Duration", "Winter 2027 and Fall 2027 semesters"],
        ["Where", "Prof. Fei Wen’s lab, University of Michigan"],
        ["Program", "Multidisciplinary Design Program (MDP)"],
      ],
      sections: [
        {
          h: "Overview",
          body: [
            "I was selected through the University of Michigan’s __Multidisciplinary Design Program__ for a research position in Prof. Fei Wen’s lab. It runs this coming semester, __starting January 13, 2027__, and through the fall semester of the 2027–28 school year.",
            "I’ll be supporting work on __virus-like nanoparticle (VLP) vaccines__ and __immune phenotyping__ using mass cytometry (CyTOF) data. VLPs mimic the outside of a virus without carrying its genetic material, so they can train the immune system safely. CyTOF measures dozens of markers on individual immune cells at once, which shows how the immune system responds.",
            "This page will be updated once the work begins.",
          ],
        },
      ],
    },
  ],

  // Hobbies are listed on the home page; none has its own page.
  // name:     hobby name
  // featured: true makes the name large and the row click to open (a dropdown)
  // teaser:   the short line under a featured name, before it opens
  // stat:     { value, label } the small highlight on the right (optional)
  // link:     { label, url } a button shown when the row opens
  // body:     paragraphs ("text", *italic* allowed), plus
  //           { videos: [{ src, poster, caption }], title } or
  //           { photos: [{ src, caption }], title }
  hobbies: [
    {
      name: "Weightlifting",
      featured: true,
      teaser: "I’ve been weightlifting for over 5 years now.",
      stat: { value: "335", label: "lb squat, Dec 2026" },
      body: [
        "I’ve been weightlifting for over 5 years now. I started in the fall of 2021 when I was in eighth grade. Besides the obvious health improvements, it’s been a gateway to finding myself physically, and it’s something I’ll always enjoy. Regardless of the time or mood, it’s been a safe haven for me. I love seeing myself get stronger, lose fat, achieve my dream physique, and maintain solid health. I started at 180 lbs, and now I am 150 lbs, benching 245 lbs and squatting 335 lbs as of December 2026. I owe a lot of my health, work ethic, and even friends to this sport, and I’ll *always* continue weightlifting.",
        { title: "Squat and bench progress", videos: [
          { src: "images/lift-squat-195x4.mp4", poster: "images/lift-squat-195x4-poster.jpg", caption: "My earliest squat: 195 lbs for 4 reps, 2023" },
          { src: "images/lift-squat-325x2.mp4", poster: "images/lift-squat-325x2-poster.jpg", caption: "325 lbs for 2 reps, 2025" },
          { src: "images/lift-squat-305x4.mp4", poster: "images/lift-squat-305x4-poster.jpg", caption: "My best squat: 305 lbs for 4 reps, 2026" },
          { src: "images/lift-bench-245.mp4", poster: "images/lift-bench-245-poster.jpg", caption: "245 lbs bench PR, 2025" },
        ] },
        "Besides just lifting, I also love coaching my peers. Many of my high school friends always tell me that they want to start lifting, so I welcome them with open arms. One of my friends, Eric, has seen a lot of progress. I hoped to help him avoid the common mistakes with form, training, etc. He’s seen incredible growth on his journey: he started at 110 lbs and is now almost 140 lbs. He’s also gotten much stronger in a relatively short time.",
        "I honestly could say that weightlifting was one of the best, if not the best, decisions of my life. It has changed the way I see health, helped me build discipline and mental fortitude, and introduced me to countless friends and a lifelong hobby. Thank you to Will, who first brought me into the gym.",
      ],
    },
    {
      name: "Food/Blogging",
      featured: true,
      teaser: "I’ve always loved food. A lot.",
      stat: { value: "100+", label: "spots ranked on Beli" },
      link: { label: "Add me on Beli! Username: SirShi", url: "https://beliapp.co/profile/SirShi" },
      body: [
        "I’ve always loved food. A lot. I grew up as a very overweight kid just because it always seemed like I couldn’t get enough. I obviously enjoy the flavors and tastes and trying new things; however, I find food to be a very communal, bonding experience. I definitely do attribute my love for food to both those things. Every time I eat out now, I take a picture of the food beforehand and rate it on Beli, a food blogging app. The app ranks my favorite restaurants, and I can even see my friends’ opinions as well. I have over 100 spots ranked, and I hope to continue making that number grow.",
        "Besides eating food, I’ve also begun to make it myself. I definitely have a sweet tooth, so I was naturally drawn to baking goods. I’ve made a tiramisu for my Friendsgiving and some cakes here and there. Now that I’m at Michigan, I’ve joined the UMBaking club and Cook to Connect, two of the main food clubs on campus.",
        "I also regularly look for top food spots whenever there’s a special occasion, so here are some of my favorites:",
        { title: "Favorites", photos: [
          { src: "images/food-il-ponte-duck.jpg", caption: "Honey lavender roasted duck, Il Ponte" },
          { src: "images/food-sarma-muhammara.jpg", caption: "Avocado muhammara, Sarma" },
          { src: "images/food-issei.jpg", caption: "Issei, Copenhagen" },
          { src: "images/food-scoop-n-scootery.jpg", caption: "Scoop N Scootery" },
          { src: "images/food-levain-cookie.jpg", caption: "Cookie, Levain" },
          { src: "images/food-copenhagen.jpg", caption: "Domoda (peanut stew), Copenhagen" },
        ] },
        "Food used to be something I feared because I was overweight, but now it’s something I always look forward to. From a good bite with my friends to a healthy, focused meal, I just enjoy eating. Maybe it’s the flavors that never get old. Happily, I always find myself looking through my food-filled camera roll and smiling. Hopefully it’ll stay that way.",
      ],
    },
    {
      name: "Rock Climbing",
      stat: { value: "V5", label: "projecting, started at V3" },
      body: ["I started rock climbing recently, and it’s something I love doing. It’s kind of a side sport for me, and I enjoy seeing myself get stronger and better with each session. My forearms grow too, so that’s a big plus.",
        "Another core component is that I move my body in a way nothing else can, and it almost has a strategy that physical sports don’t usually replicate at a slow pace, as rock climbing does. I started by doing a V3, and now I’m projecting a V5."],
    },
    {
      name: "Basketball",
      body: ["Basketball is the main sport I do besides weightlifting. I play it recreationally for the most part, and it’s very enjoyable. It’s something that calms me down, and I play it a lot with one of my close friends, Eric.",
        "He and I have a one-on-one series that’s currently up to the finale, “Game 7,” which will be held on a court in Boston after a signature on a fake contract we made in Google Docs. The loser must pay for the other’s meal at a steakhouse. Besides playing with Eric, basketball is genuinely super fun to me, and I really hope to continue playing recreationally with friends."],
    },
    {
      name: "Running",
      body: ["Running is something I’ve gotten into very recently, since my roommate Ronan ran a sub-3-hour marathon. It’s honestly been one of my favorite things to do.",
        "Just running at a conversational pace with music in and admiring the beauty really makes me reflect and pause on my life. That soothing peace I get from it is why I’ll continue to do it in college and hopefully for as long as I can walk."],
    },
    {
      name: "Piano",
      stat: { value: "5+ yrs", label: "played before" },
      body: ["I previously played piano for over 5 years, which I almost felt forced to do just to keep up a hobby. I remember that the last piece I played fully was *Turkish March* by Mozart.",
        "Now, I want to play a lot of the songs I listen to, so my urge for piano has come back, but this time in the form of genuine passion rather than “forcing.” I hope to play songs that I love, and I now even find myself playing air piano in public sometimes."],
    },
    {
      name: "Reading",
      body: ["Reading is something that I always hated in the past. Whenever I got assigned a book, I’d read it as if I were forced to, and I felt that made it worse for me.",
        "Recently, I’ve been reading a lot of self-help books. Some include *Life Is What You Make It* by Peter Buffett (yes, Warren Buffett’s son) and *The Alchemist*. These books help me refresh my life and reassure me with wisdom. I hope to read *The Almanack of Naval Ravikant* or Kierkegaard’s books."],
    },
  ],
};
