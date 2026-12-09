/*
 * English interface text + lesson list.
 * To add a language (e.g. Tamil), copy this file to ta.js, translate the
 * values (keep the keys), and load it on pages whose <html lang="ta">.
 * See README.md → "Adding a language".
 */
window.UX = window.UX || {};
window.UX.i18n = window.UX.i18n || {};

window.UX.i18n.en = {
  siteName: "Open UX School",
  tagline: "UI/UX explained in plain language. Free, for everyone.",
  nav: { home: "Home", learn: "Learning path", glossary: "Glossary", today: "UX today" },
  skip: "Skip to main content",
  footer: {
    mission: "Free and open. Knowledge shared so more people can design for people.",
    hint: "Tip: tap any ⓘ next to a word to see what it means."
  },
  lesson: {
    of: "Lesson {n} of {total}",
    minutes: "{m} min read",
    prev: "Previous",
    next: "Next",
    markDone: "Mark lesson as complete",
    done: "✓ Completed. Nice work!",
    undo: "Mark as not done",
    pathTitle: "Learning path",
    backHome: "Back to all lessons",
    finished: "You finished the path! 🎉"
  },
  quiz: {
    check: "Check my answer",
    correct: "Correct! ",
    wrong: "Not quite. ",
    pick: "Pick an answer first."
  },
  icard: {
    close: "Close",
    analogy: "Think of it like",
    more: "See it in the glossary →",
    btnLabel: "What does “{term}” mean?"
  },
  glossary: {
    search: "Search terms… (e.g. wireframe)",
    all: "All",
    related: "Related:",
    empty: "No terms match. Try a shorter word.",
    count: "{n} terms"
  },
  home: { lessonN: "Lesson {n}", done: "✓ Done", continue: "Continue learning →" },
  progress: "Your progress",
  progressText: "{done} of {total} lessons done",

  lessons: [
    { id: "01-what-is-ui-ux", title: "What are UI and UX?", summary: "The difference between how something looks and how it feels to use, explained with a restaurant.", minutes: 8 },
    { id: "02-design-thinking", title: "How designers think", summary: "Design Thinking and the Double Diamond: a repeatable way to solve the right problem.", minutes: 10 },
    { id: "03-understanding-users", title: "Understanding users", summary: "User research, interviews, personas and journey maps. Learning before guessing.", minutes: 12 },
    { id: "04-information-architecture", title: "Organising information", summary: "Information architecture, navigation and user flows: helping people find things.", minutes: 10 },
    { id: "05-wireframes-prototypes", title: "Sketches, wireframes and prototypes", summary: "Going from a rough idea to something people can click on, cheaply.", minutes: 10 },
    { id: "06-visual-design", title: "Visual design basics", summary: "Hierarchy, typography, colour, spacing and grids. Why some screens feel calm.", minutes: 12 },
    { id: "07-usability-testing", title: "Testing with real people", summary: "Usability testing and the 10 heuristics: finding problems before your users do.", minutes: 12 },
    { id: "08-accessibility", title: "Designing for everyone", summary: "Accessibility and inclusive design: products that work for people of all abilities.", minutes: 10 }
  ]
};
