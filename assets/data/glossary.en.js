/*
 * Glossary: English.
 * Every ⓘ card on the site reads from here.
 *
 * Each entry:
 *   id (the object key)  → used in HTML as  data-term="id"
 *   term      → the word as displayed
 *   cat       → category (used for filters on the glossary page)
 *   meaning   → plain-language meaning (1–2 sentences, no jargon!)
 *   analogy   → an everyday comparison
 *   related   → other ids (optional)
 *
 * Writing rule: if a meaning needs another jargon word, that word must also
 * be in this file, or be rewritten in plain words.
 */
window.UX = window.UX || {};
window.UX.glossary = window.UX.glossary || {};

window.UX.glossary.en = {
  /* ---------------- Basics ---------------- */
  ui: {
    term: "UI (User Interface)", cat: "Basics",
    meaning: "Everything you see and touch on a screen to use a product: buttons, text, colours, icons, menus.",
    analogy: "In a car, the UI is the steering wheel, pedals and dashboard: the parts you actually handle.",
    related: ["ux", "visual-design"]
  },
  ux: {
    term: "UX (User Experience)", cat: "Basics",
    meaning: "How it feels to use a product from start to finish: is it easy, quick, clear and pleasant, or confusing and annoying?",
    analogy: "In a car, UX is the whole drive: is it comfortable, do you feel in control, do you arrive relaxed?",
    related: ["ui", "usability"]
  },
  user: {
    term: "User", cat: "Basics",
    meaning: "The person who uses a product or service. Designers are rarely the users, which is why we study real ones.",
    analogy: "For a bus, the users are the passengers, not the engineers who built it.",
    related: ["persona", "user-research"]
  },
  "user-centred-design": {
    term: "User-centred design", cat: "Basics",
    meaning: "An approach where the needs of real users guide every decision, and ideas are checked with them again and again.",
    analogy: "A tailor who measures you before cutting the cloth, then asks you to try it on before finishing.",
    related: ["design-thinking", "user-research"]
  },
  usability: {
    term: "Usability", cat: "Basics",
    meaning: "How easily people can use something to get their task done, without mistakes or frustration.",
    analogy: "A door you can open on the first try has good usability. One where you push when you should pull does not.",
    related: ["usability-testing", "heuristic"]
  },
  product: {
    term: "Product", cat: "Basics",
    meaning: "Anything people use that has been designed: an app, a website, a ticket machine, even a form.",
    analogy: "Like a dish at a restaurant: something made on purpose for someone to use.",
    related: ["user"]
  },
  stakeholder: {
    term: "Stakeholder", cat: "Process & Team",
    meaning: "Anyone who cares about how a project turns out, such as the business owner, managers, developers or support staff.",
    analogy: "At a wedding: the couple, parents, caterer and photographer all have a stake in how the day goes.",
    related: ["handoff"]
  },
  "pain-point": {
    term: "Pain point", cat: "Research",
    meaning: "A problem, annoyance or frustration a user runs into while trying to do something.",
    analogy: "Long queues at the bank are a pain point for customers.",
    related: ["journey-map", "user-research"]
  },
  "mental-model": {
    term: "Mental model", cat: "Basics",
    meaning: "What a person already believes about how something works, based on past experience.",
    analogy: "You expect a shopping cart icon to hold the things you want to buy, because every shop works that way.",
    related: ["affordance", "consistency"]
  },
  affordance: {
    term: "Affordance", cat: "Design",
    meaning: "A clue in the design that tells you what you can do with something, like a button that looks pressable.",
    analogy: "A door handle invites you to pull, while a flat metal plate invites you to push.",
    related: ["mental-model", "cta"]
  },
  "cognitive-load": {
    term: "Cognitive load", cat: "Basics",
    meaning: "How much thinking and remembering a design asks of people. Less is usually better.",
    analogy: "Being told ten phone numbers at once versus one. Your brain can only juggle so much.",
    related: ["visual-hierarchy", "white-space"]
  },
  friction: {
    term: "Friction", cat: "Basics",
    meaning: "Anything that slows people down or makes a task harder: extra steps, confusing words, long forms.",
    analogy: "Like walking through sand instead of on a smooth road.",
    related: ["pain-point", "user-flow"]
  },

  /* ---------------- Process & Team ---------------- */
  "design-thinking": {
    term: "Design Thinking", cat: "Process & Team",
    meaning: "A problem-solving approach in five stages: Empathise, Define, Ideate, Prototype, Test. It starts with people rather than technology.",
    analogy: "A doctor listens and examines before writing a prescription, then checks if the medicine worked.",
    related: ["double-diamond", "empathy", "ideation"]
  },
  "double-diamond": {
    term: "Double Diamond", cat: "Process & Team",
    meaning: "A picture of the design process: first explore the problem widely, then narrow down, then explore solutions widely, then narrow down again.",
    analogy: "Planning a trip: look at many places, pick one; look at many routes, pick one.",
    related: ["design-thinking", "diverge-converge"]
  },
  "diverge-converge": {
    term: "Diverge & converge", cat: "Process & Team",
    meaning: "Diverge means opening up to many ideas. Converge means narrowing down to the best ones.",
    analogy: "Brainstorming every possible baby name (diverge), then choosing one (converge).",
    related: ["double-diamond", "ideation"]
  },
  empathy: {
    term: "Empathy", cat: "Research",
    meaning: "Understanding how another person feels and what they need, from their point of view rather than yours.",
    analogy: "Walking a mile in someone else's shoes.",
    related: ["empathy-map", "user-research"]
  },
  "problem-statement": {
    term: "Problem statement", cat: "Process & Team",
    meaning: "One clear sentence describing who has a problem, what the problem is, and why it matters.",
    analogy: "Telling a mechanic \"my brakes squeak when I stop\" instead of \"my car is weird\".",
    related: ["how-might-we", "design-thinking"]
  },
  "how-might-we": {
    term: "How Might We (HMW)", cat: "Process & Team",
    meaning: "A way of turning a problem into an open question that invites ideas, e.g. \"How might we make bill payment feel quick?\"",
    analogy: "Instead of saying \"the queue is too long\", asking \"how might we make waiting less boring?\"",
    related: ["problem-statement", "ideation"]
  },
  ideation: {
    term: "Ideation", cat: "Process & Team",
    meaning: "The stage where you come up with lots of possible solutions without judging them too early.",
    analogy: "Throwing every topping idea on the table before deciding the pizza.",
    related: ["diverge-converge", "how-might-we"]
  },
  iteration: {
    term: "Iteration", cat: "Process & Team",
    meaning: "Improving something in repeated rounds: make, test, learn, improve, and again.",
    analogy: "Cooking a new recipe, tasting it, adding salt, tasting again.",
    related: ["prototype", "usability-testing"]
  },
  mvp: {
    term: "MVP (Minimum Viable Product)", cat: "Process & Team",
    meaning: "The simplest version of a product that still solves the core problem, built to learn from real users quickly.",
    analogy: "Before opening a restaurant, selling your dish at a weekend stall to see if people like it.",
    related: ["iteration", "prototype"]
  },
  handoff: {
    term: "Handoff", cat: "Process & Team",
    meaning: "The moment designers pass finished designs (with sizes, colours, behaviour notes) to developers to build.",
    analogy: "An architect handing the final blueprints to the construction team.",
    related: ["design-system", "stakeholder"]
  },

  /* ---------------- Research ---------------- */
  "user-research": {
    term: "User research", cat: "Research",
    meaning: "Learning about the people you design for (their needs, habits and problems) by talking to them, watching them, or studying data.",
    analogy: "A chef asking regular customers what they love and hate before changing the menu.",
    related: ["interview", "survey", "usability-testing"]
  },
  interview: {
    term: "User interview", cat: "Research",
    meaning: "A one-to-one conversation with a user to understand their experiences, using open questions, not yes/no ones.",
    analogy: "A friendly chat where you mostly listen, like a journalist gathering a story.",
    related: ["user-research", "qualitative"]
  },
  survey: {
    term: "Survey", cat: "Research",
    meaning: "A set of written questions sent to many people, useful for spotting patterns across a big group.",
    analogy: "The feedback form you get after a hotel stay.",
    related: ["quantitative", "user-research"]
  },
  qualitative: {
    term: "Qualitative research", cat: "Research",
    meaning: "Research that explores why and how, through stories, words and observations, usually with a small number of people.",
    analogy: "Asking five friends why they stopped going to a café.",
    related: ["quantitative", "interview"]
  },
  quantitative: {
    term: "Quantitative research", cat: "Research",
    meaning: "Research that measures how many or how much using numbers, usually with lots of people.",
    analogy: "Counting how many customers the café lost this month.",
    related: ["qualitative", "survey", "ab-testing"]
  },
  persona: {
    term: "Persona", cat: "Research",
    meaning: "A realistic, made-up character built from research, representing a group of similar users, to keep the team focused on real needs.",
    analogy: "Like a character sketch in a novel, but based on facts from real people.",
    related: ["user-research", "empathy-map"]
  },
  "empathy-map": {
    term: "Empathy map", cat: "Research",
    meaning: "A simple chart of what a user Says, Thinks, Does and Feels, to understand them more deeply.",
    analogy: "A four-part notebook page about a person: their words, thoughts, actions and feelings.",
    related: ["persona", "empathy"]
  },
  "journey-map": {
    term: "User journey map", cat: "Research",
    meaning: "A timeline of every step a user takes to reach a goal, showing what they do, think and feel at each step, including the low points.",
    analogy: "A travel diary of ordering food: hungry → searching → ordering → waiting → eating, with moods marked.",
    related: ["pain-point", "touchpoint", "persona"]
  },
  touchpoint: {
    term: "Touchpoint", cat: "Research",
    meaning: "Any moment a person comes into contact with a product or company: an ad, the app, an email, a phone call.",
    analogy: "Every time you meet a shop: its signboard, its staff, its bill, its delivery person.",
    related: ["journey-map"]
  },
  "competitive-analysis": {
    term: "Competitive analysis", cat: "Research",
    meaning: "Studying similar products to learn what they do well, what they do badly, and where there's a gap.",
    analogy: "Visiting other bakeries in town before opening yours.",
    related: ["user-research"]
  },

  /* ---------------- Structure ---------------- */
  ia: {
    term: "Information Architecture (IA)", cat: "Structure",
    meaning: "How content is organised, grouped and labelled so people can find what they need.",
    analogy: "How a supermarket arranges its aisles: dairy together, snacks together, clear signs above.",
    related: ["sitemap", "navigation", "card-sorting"]
  },
  sitemap: {
    term: "Sitemap", cat: "Structure",
    meaning: "A diagram showing all the pages of a website or app and how they connect, like a family tree.",
    analogy: "The floor directory board at a shopping mall.",
    related: ["ia", "navigation"]
  },
  navigation: {
    term: "Navigation", cat: "Structure",
    meaning: "The menus, links and buttons that let people move around a product and know where they are.",
    analogy: "Road signs and street names in a city.",
    related: ["ia", "breadcrumb"]
  },
  breadcrumb: {
    term: "Breadcrumb", cat: "Structure",
    meaning: "A small trail of links (like Home › Shoes › Running) showing where you are and how to go back.",
    analogy: "Hansel and Gretel's trail of breadcrumbs to find their way home.",
    related: ["navigation"]
  },
  "card-sorting": {
    term: "Card sorting", cat: "Structure",
    meaning: "A research activity where people group topics written on cards in a way that makes sense to them, to guide how content is organised.",
    analogy: "Asking friends to sort a messy kitchen drawer into groups that make sense to them.",
    related: ["ia", "user-research"]
  },
  "user-flow": {
    term: "User flow", cat: "Structure",
    meaning: "The path of steps and screens a person goes through to complete one task, like signing up or paying.",
    analogy: "A recipe's step list: do this, then this, if X then that.",
    related: ["journey-map", "wireframe", "friction"]
  },
  "happy-path": {
    term: "Happy path", cat: "Structure",
    meaning: "The ideal route through a task where nothing goes wrong. Designers also plan for errors and detours.",
    analogy: "A trip with no traffic, no rain and no wrong turns. Nice, but not always real.",
    related: ["user-flow", "edge-case"]
  },
  "edge-case": {
    term: "Edge case", cat: "Structure",
    meaning: "An unusual situation the design must still handle, like a very long name, no internet, or an empty list.",
    analogy: "Planning a party menu and remembering the one guest who is allergic to nuts.",
    related: ["happy-path"]
  },

  /* ---------------- Design ---------------- */
  sketch: {
    term: "Sketch", cat: "Design",
    meaning: "A quick, rough hand drawing of an idea. Fast, cheap and easy to throw away.",
    analogy: "Drawing a map on a napkin to explain directions.",
    related: ["wireframe", "low-fi"]
  },
  wireframe: {
    term: "Wireframe", cat: "Design",
    meaning: "A simple black-and-white layout of a screen showing where things go (headings, images, buttons) without colours or final details.",
    analogy: "A building's blueprint: it shows the rooms and doors, not the paint and furniture.",
    related: ["low-fi", "mockup", "prototype"]
  },
  "low-fi": {
    term: "Low-fidelity (low-fi)", cat: "Design",
    meaning: "Rough and simple. Low-fi designs look unfinished on purpose so people focus on ideas, not details.",
    analogy: "A pencil sketch of a portrait before the painting.",
    related: ["high-fi", "wireframe", "sketch"]
  },
  "high-fi": {
    term: "High-fidelity (high-fi)", cat: "Design",
    meaning: "Detailed and polished, looking almost exactly like the real product, with real colours, images and text.",
    analogy: "The finished oil painting.",
    related: ["low-fi", "mockup"]
  },
  mockup: {
    term: "Mockup", cat: "Design",
    meaning: "A realistic, static picture of what a screen will look like, with colours, fonts and images, but you can't click it.",
    analogy: "A photo of a dish on the menu: you see it, but you can't eat it yet.",
    related: ["wireframe", "prototype", "high-fi"]
  },
  prototype: {
    term: "Prototype", cat: "Design",
    meaning: "A clickable model of a product used to test ideas before building the real thing. Can be rough paper or very realistic.",
    analogy: "A model flat in a new building that you can walk through before buying.",
    related: ["mockup", "usability-testing", "iteration"]
  },
  "design-tool": {
    term: "Design tool (e.g. Figma)", cat: "Design",
    meaning: "Software used to draw screens, build prototypes and share designs with a team. Figma, Penpot and Sketch are common examples.",
    analogy: "What Word is for writing, these tools are for designing screens.",
    related: ["prototype", "component"]
  },
  "visual-design": {
    term: "Visual design", cat: "Design",
    meaning: "The look of a product (colour, type, images, spacing) arranged to be clear, attractive and on-brand.",
    analogy: "Interior decoration: it makes a house welcoming and easy to move around.",
    related: ["ui", "typography", "colour-palette"]
  },
  "visual-hierarchy": {
    term: "Visual hierarchy", cat: "Design",
    meaning: "Arranging things so the most important ones get noticed first, using size, colour, weight and position.",
    analogy: "A newspaper front page: the big headline first, then smaller stories.",
    related: ["typography", "contrast", "white-space"]
  },
  typography: {
    term: "Typography", cat: "Design",
    meaning: "The style and arrangement of text: which fonts, sizes, line spacing and weights are used, so reading is easy.",
    analogy: "Handwriting for a product: neat and well-spaced, or cramped and hard to read.",
    related: ["typeface", "visual-hierarchy"]
  },
  typeface: {
    term: "Typeface / font", cat: "Design",
    meaning: "A family of letter designs (like Arial or Noto Sans). A font is one specific style of it, like Bold 16.",
    analogy: "A typeface is a song; a font is one particular recording of it.",
    related: ["typography"]
  },
  "colour-palette": {
    term: "Colour palette", cat: "Design",
    meaning: "The small, chosen set of colours a product uses, each with a job (main brand colour, background, warning red…).",
    analogy: "A uniform: a few colours used consistently so everyone recognises the team.",
    related: ["contrast", "visual-design"]
  },
  contrast: {
    term: "Contrast", cat: "Design",
    meaning: "The difference between two things, such as dark text on a light background. Good contrast makes things easy to see and read.",
    analogy: "Black ink on white paper versus grey ink on grey paper.",
    related: ["colour-palette", "wcag", "accessibility"]
  },
  "white-space": {
    term: "White space (negative space)", cat: "Design",
    meaning: "Empty space around and between elements. It isn't wasted; it gives the eye room to rest and groups related things.",
    analogy: "The pauses between sentences when someone speaks. Without them, it's just noise.",
    related: ["visual-hierarchy", "proximity"]
  },
  proximity: {
    term: "Proximity", cat: "Design",
    meaning: "Things placed close together look related; things far apart look separate.",
    analogy: "People standing in a group at a party are probably together.",
    related: ["white-space", "alignment"]
  },
  alignment: {
    term: "Alignment", cat: "Design",
    meaning: "Lining elements up along the same edges or centre so a screen looks orderly and is easy to scan.",
    analogy: "Books lined up neatly on a shelf versus thrown in a pile.",
    related: ["grid", "proximity"]
  },
  grid: {
    term: "Grid", cat: "Design",
    meaning: "Invisible columns and rows that designers use to place things consistently on a screen.",
    analogy: "The lines in a notebook that keep your handwriting straight.",
    related: ["alignment", "responsive"]
  },
  consistency: {
    term: "Consistency", cat: "Design",
    meaning: "Making similar things look and behave the same way everywhere, so people learn once and reuse that knowledge.",
    analogy: "Traffic lights are red for stop in every street, so you never have to re-learn.",
    related: ["design-system", "mental-model"]
  },
  cta: {
    term: "CTA (Call to Action)", cat: "Design",
    meaning: "The main button or link that asks the user to do something, like \"Buy now\" or \"Sign up\".",
    analogy: "The \"Order here\" sign at a food counter.",
    related: ["visual-hierarchy", "affordance"]
  },
  icon: {
    term: "Icon", cat: "Design",
    meaning: "A small picture that stands for an action or idea, like a magnifying glass for search. Best used with a text label.",
    analogy: "The male/female symbols on restroom doors.",
    related: ["affordance"]
  },
  component: {
    term: "Component", cat: "Design",
    meaning: "A reusable building block of a screen (a button, a card, a search bar) designed once and used many times.",
    analogy: "LEGO bricks: the same pieces build many different things.",
    related: ["design-system"]
  },
  "design-system": {
    term: "Design system", cat: "Design",
    meaning: "A shared library of components, colours, fonts and rules a team uses to build products that look and work consistently.",
    analogy: "A cookbook plus a well-stocked pantry that every chef in a restaurant chain uses.",
    related: ["component", "consistency", "design-tokens"]
  },
  "design-tokens": {
    term: "Design tokens", cat: "Design",
    meaning: "Named values for design choices (like \"primary-colour = #4b3fd8\") so designers and developers use exactly the same values.",
    analogy: "Paint colour codes at a hardware store: everyone mixes exactly the same shade.",
    related: ["design-system"]
  },
  responsive: {
    term: "Responsive design", cat: "Design",
    meaning: "Designing screens that rearrange themselves to work well on any size: phone, tablet or computer.",
    analogy: "Water takes the shape of whatever glass you pour it into.",
    related: ["breakpoint", "grid", "mobile-first"]
  },
  breakpoint: {
    term: "Breakpoint", cat: "Design",
    meaning: "A screen width at which the layout changes, for example from one column on phones to three on laptops.",
    analogy: "A folding table that opens up once you have enough room.",
    related: ["responsive"]
  },
  "mobile-first": {
    term: "Mobile-first", cat: "Design",
    meaning: "Designing for small phone screens first, then adding more for bigger screens. It forces you to focus on what matters most.",
    analogy: "Packing a small cabin bag first: you only take the essentials.",
    related: ["responsive"]
  },
  feedback: {
    term: "Feedback (in design)", cat: "Design",
    meaning: "The way a product tells you something happened, like a button changing colour, a sound, or a \"Saved!\" message.",
    analogy: "The click of a seatbelt telling you it's locked.",
    related: ["microinteraction", "affordance"]
  },
  microinteraction: {
    term: "Microinteraction", cat: "Design",
    meaning: "A tiny moment of interaction with one purpose, like liking a post, a toggle switching, or a pull-to-refresh animation.",
    analogy: "The little 'ding' when a lift arrives.",
    related: ["feedback"]
  },
  onboarding: {
    term: "Onboarding", cat: "Design",
    meaning: "The first experience of a new user, helping them understand and start using a product.",
    analogy: "The first-day tour a new employee gets at the office.",
    related: ["user-flow", "friction"]
  },
  "empty-state": {
    term: "Empty state", cat: "Design",
    meaning: "What a screen shows when there's nothing in it yet, like an empty cart. A good one explains what to do next.",
    analogy: "A new notebook with a note on the first page saying \"Start writing here\".",
    related: ["edge-case", "onboarding"]
  },
  "dark-pattern": {
    term: "Dark pattern", cat: "Design",
    meaning: "A design trick that pushes people into things they didn't mean to do, like hidden fees or a cancel button that's hard to find. Unethical.",
    analogy: "A shop that makes the exit door hard to find so you keep shopping.",
    related: ["ethics"]
  },
  ethics: {
    term: "Design ethics", cat: "Basics",
    meaning: "Taking responsibility for how designs affect people's time, money, privacy, wellbeing and fairness.",
    analogy: "A doctor's promise to \"first, do no harm\", applied to products.",
    related: ["dark-pattern", "inclusive-design"]
  },

  /* ---------------- Testing ---------------- */
  "usability-testing": {
    term: "Usability testing", cat: "Testing",
    meaning: "Watching real people try to complete tasks with your design to see where they get stuck. You test the design, not the person.",
    analogy: "Giving a friend your hand-drawn directions and watching whether they reach your house.",
    related: ["think-aloud", "task", "heuristic"]
  },
  "think-aloud": {
    term: "Think-aloud", cat: "Testing",
    meaning: "Asking test participants to say what they are thinking as they use a design, so you hear their confusion as it happens.",
    analogy: "A sports commentator describing every move live.",
    related: ["usability-testing"]
  },
  task: {
    term: "Task (in testing)", cat: "Testing",
    meaning: "A realistic goal you give a participant during a test, e.g. \"Find a vegetarian recipe for dinner\".",
    analogy: "A driving examiner saying \"Please park in that space\".",
    related: ["usability-testing"]
  },
  heuristic: {
    term: "Heuristic", cat: "Testing",
    meaning: "A rule of thumb. In UX, the famous 10 usability heuristics are general guidelines for spotting common design problems.",
    analogy: "\"Red sky at night, shepherd's delight\": a handy rule, not an exact science.",
    related: ["heuristic-evaluation", "usability"]
  },
  "heuristic-evaluation": {
    term: "Heuristic evaluation", cat: "Testing",
    meaning: "An expert review where designers check a product against a list of usability rules of thumb to find problems.",
    analogy: "A building inspector walking through with a safety checklist.",
    related: ["heuristic", "usability-testing"]
  },
  "ab-testing": {
    term: "A/B testing", cat: "Testing",
    meaning: "Showing two versions of a design to different groups of real users and measuring which one works better.",
    analogy: "Selling two cover designs of the same book and seeing which sells more.",
    related: ["quantitative", "iteration"]
  },
  metric: {
    term: "Metric", cat: "Testing",
    meaning: "A number you track to see if a design is working, like how many people finish sign-up or how long a task takes.",
    analogy: "Your step count on a fitness band.",
    related: ["ab-testing", "quantitative"]
  },
  "error-prevention": {
    term: "Error prevention", cat: "Testing",
    meaning: "Designing so mistakes are hard to make in the first place, like greying out a button until a form is complete.",
    analogy: "A plug that only fits the socket one way round.",
    related: ["heuristic", "feedback"]
  },

  /* ---------------- Accessibility ---------------- */
  accessibility: {
    term: "Accessibility (a11y)", cat: "Accessibility",
    meaning: "Designing products that people with disabilities can use: blind, deaf, with limited movement, with learning differences, and more. \"a11y\" is short for it (a + 11 letters + y).",
    analogy: "A ramp next to the stairs: essential for some, helpful for everyone with a pram or suitcase.",
    related: ["inclusive-design", "wcag", "screen-reader"]
  },
  "inclusive-design": {
    term: "Inclusive design", cat: "Accessibility",
    meaning: "Designing with and for the full range of people (different abilities, ages, languages, incomes, devices) rather than an \"average\" user.",
    analogy: "Cooking a meal with options so that vegetarians, kids and spice-lovers all have something to enjoy.",
    related: ["accessibility"]
  },
  wcag: {
    term: "WCAG", cat: "Accessibility",
    meaning: "Web Content Accessibility Guidelines: the international rulebook for making websites and apps accessible. Levels A, AA and AAA.",
    analogy: "Building codes for the web: the minimum rules so a place is safe and usable.",
    related: ["accessibility", "contrast"]
  },
  "screen-reader": {
    term: "Screen reader", cat: "Accessibility",
    meaning: "Software that reads out what's on screen, used by people who are blind or have low vision.",
    analogy: "A friend reading a menu aloud to you.",
    related: ["alt-text", "accessibility"]
  },
  "alt-text": {
    term: "Alt text", cat: "Accessibility",
    meaning: "A short written description of an image, read aloud by screen readers and shown if the image fails to load.",
    analogy: "Describing a photo to someone over the phone.",
    related: ["screen-reader"]
  },
  "touch-target": {
    term: "Touch target", cat: "Accessibility",
    meaning: "The area of a button you can tap. It should be big enough for any finger, around 44–48 pixels.",
    analogy: "A lift button sized for a thumb, not a pin.",
    related: ["accessibility", "affordance"]
  },
  "colour-blindness": {
    term: "Colour blindness", cat: "Accessibility",
    meaning: "Difficulty telling certain colours apart (often red and green). It's why colour should never be the only way to show meaning.",
    analogy: "Traffic lights also use position (top = stop) so everyone can read them.",
    related: ["contrast", "accessibility"]
  },

  /* ---------------- Trends ---------------- */
  "conversational-ui": {
    term: "Conversational UI", cat: "Trends",
    meaning: "An interface you use by typing or talking in normal language, like a chatbot or voice assistant, instead of tapping menus.",
    analogy: "Asking a shop assistant instead of searching the shelves yourself.",
    related: ["ai-ux"]
  },
  "ai-ux": {
    term: "Designing for AI", cat: "Trends",
    meaning: "Designing products that use AI so people understand what it can do, can check and correct its answers, and stay in control.",
    analogy: "A new assistant at work: useful, but you should know what they're good at and review their work.",
    related: ["conversational-ui", "trust"]
  },
  trust: {
    term: "Trust (in UX)", cat: "Trends",
    meaning: "Whether people feel safe relying on a product: it's honest, predictable, protects their data, and admits when it might be wrong.",
    analogy: "A shop that gives clear prices and easy refunds earns regular customers.",
    related: ["ethics", "ai-ux"]
  },
  "dark-mode": {
    term: "Dark mode", cat: "Trends",
    meaning: "A colour scheme with light text on a dark background. Many people prefer it at night; good products offer both.",
    analogy: "Switching the room lights to dim in the evening.",
    related: ["contrast", "colour-palette"]
  }
};
