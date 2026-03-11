import { useState, useRef } from "react";

const IDEAS = [
  {
    id: 1, category: "Frontend", difficulty: "Medium", timeEstimate: "3–4 weeks",
    title: "Git Blame Visualizer",
    tagline: "Turn any GitHub repo into an animated contribution heatmap.",
    twist: "Instead of just showing commit history, this shows who wrote which line of code and when — animated on a timeline. Recruiters see it and immediately know you understand how real codebases evolve.",
    learns: [
      "GitHub OAuth — letting users log in with their GitHub account instead of a password",
      "D3.js data viz — turning raw numbers into moving charts and graphs on screen",
      "API pagination — fetching large amounts of data in pages so the app doesn't crash",
    ],
    prereqs: ["Basic React — you've built at least one React project before", "REST APIs — you know how to fetch data from a URL"],
    stack: ["React", "D3.js", "GitHub API", "TypeScript"],
    tools: ["VS Code", "Vercel", "GitHub OAuth"],
    links: { github: "https://github.com/search?q=github+contribution+visualizer", youtube: "https://youtube.com/results?search_query=github+api+d3+visualization", dribbble: "https://dribbble.com/search/github+dashboard" },
  },
  {
    id: 2, category: "Backend", difficulty: "Hard", timeEstimate: "5–6 weeks",
    title: "Real-Time Code Review Queue",
    tagline: "Async code review tool with live presence — see who's reviewing right now.",
    twist: "Multiple people can review the same code at the same time and see each other's cursors moving live — like Google Docs but for code reviews. No refreshing, no lag. This is the kind of system that powers tools like Figma and Notion.",
    learns: [
      "WebSockets — a way for the server to push updates to the browser instantly without the user refreshing",
      "Redis pub/sub — a messaging system that lets different parts of your app talk to each other in real time",
      "Conflict resolution — figuring out what to do when two people edit the same thing at the same time",
    ],
    prereqs: ["Node.js or Python — you can build a basic server", "Basic databases — you understand what a table and a query is"],
    stack: ["Next.js", "FastAPI", "Redis", "PostgreSQL", "Docker"],
    tools: ["Docker", "Redis", "Supabase", "Railway"],
    links: { github: "https://github.com/search?q=realtime+code+review+websocket", youtube: "https://youtube.com/results?search_query=websocket+redis+realtime+collaboration", dribbble: "https://dribbble.com/search/code+review+tool" },
  },
  {
    id: 3, category: "ML/AI", difficulty: "Hard", timeEstimate: "4–5 weeks",
    title: "Resume Gap Detector",
    tagline: "Paste your resume and a job description — get told exactly what's missing.",
    twist: "Most tools just match keywords. This one actually understands meaning. So if the job wants 'machine learning experience' and you wrote 'built predictive models', it connects those even though the words are different.",
    learns: [
      "Text embeddings — how AI converts sentences into numbers so it can measure how similar two pieces of text are",
      "Cosine similarity — a maths trick for comparing two sets of numbers to see how close they are in meaning",
      "FastAPI — a Python tool for building fast, clean web APIs that your frontend can talk to",
    ],
    prereqs: ["Python basics — you can write functions and use libraries", "Some ML exposure helps — but not required"],
    stack: ["Python", "FastAPI", "OpenAI API", "Next.js", "Supabase"],
    tools: ["Python", "HuggingFace", "Vercel", "Supabase"],
    links: { github: "https://github.com/search?q=resume+job+matcher+nlp+embeddings", youtube: "https://youtube.com/results?search_query=resume+nlp+python+openai", dribbble: "https://dribbble.com/search/resume+app+ui" },
  },
  {
    id: 4, category: "Systems", difficulty: "Hard", timeEstimate: "6–8 weeks",
    title: "Mini Container Runtime",
    tagline: "Build a stripped-down version of Docker from scratch.",
    twist: "Docker is just a program that uses features built into Linux to create isolated boxes for other programs. This project builds that same thing from scratch — no Docker involved. Almost no students do this, which is exactly why it stands out.",
    learns: [
      "Linux namespaces — a kernel feature that makes a process think it has its own private computer",
      "cgroups — a Linux feature for limiting how much CPU and memory a process can use",
      "chroot jails — tricking a program into thinking a folder is the root of the entire filesystem",
    ],
    prereqs: ["C or Go basics — you're comfortable with low-level code", "Linux comfort — you use the terminal regularly"],
    stack: ["Go", "C", "Linux", "cgroups", "Make"],
    tools: ["GCC", "GDB", "Linux", "Make"],
    links: { github: "https://github.com/search?q=container+runtime+from+scratch+go", youtube: "https://youtube.com/results?search_query=build+docker+from+scratch+linux", dribbble: "https://dribbble.com/search/system+monitoring+dashboard" },
  },
  {
    id: 5, category: "Mobile", difficulty: "Medium", timeEstimate: "4–5 weeks",
    title: "Offline-First Study Sync",
    tagline: "Flashcard app that works without internet and syncs perfectly when you reconnect.",
    twist: "Most apps just break or lose data when you go offline. This one saves everything locally first, then when you're back online it figures out how to merge your changes with any changes made on your other devices — without conflicts.",
    learns: [
      "CRDTs — Conflict-free Replicated Data Types, a clever algorithm that lets two devices independently make changes and merge them perfectly later",
      "SQLite — a tiny database that lives on the device itself, no server needed",
      "Background sync — triggering data uploads automatically when the internet comes back",
    ],
    prereqs: ["React Native basics — you've built or followed a mobile app tutorial", "Async data concepts — you understand promises and async/await"],
    stack: ["React Native", "SQLite", "Supabase", "Expo", "TypeScript"],
    tools: ["Expo", "SQLite", "Supabase", "Figma"],
    links: { github: "https://github.com/search?q=offline+first+crdt+react+native", youtube: "https://youtube.com/results?search_query=offline+first+crdt+mobile", dribbble: "https://dribbble.com/search/flashcard+app+mobile" },
  },
  {
    id: 6, category: "Frontend", difficulty: "Easy", timeEstimate: "2–3 weeks",
    title: "Dev Portfolio OS",
    tagline: "Your portfolio website looks and works like a desktop operating system.",
    twist: "Instead of a boring scroll-down portfolio, visitors see a fake desktop with windows they can drag around. Each window is a section of your portfolio. It's so unusual that people screenshot it and share it.",
    learns: [
      "Drag and drop API — the built-in browser feature that lets you click and drag elements around the screen",
      "Z-index management — controlling which elements appear on top of others when windows overlap",
      "CSS transforms — moving, scaling and rotating elements smoothly using CSS",
    ],
    prereqs: ["React — you're comfortable with components and state", "CSS basics — you understand flexbox and positioning"],
    stack: ["React", "Framer Motion", "TypeScript", "CSS"],
    tools: ["VS Code", "Figma", "Vercel"],
    links: { github: "https://github.com/search?q=portfolio+os+desktop+ui+react", youtube: "https://youtube.com/results?search_query=portfolio+os+ui+react", dribbble: "https://dribbble.com/search/desktop+os+portfolio" },
  },
  {
    id: 7, category: "Backend", difficulty: "Medium", timeEstimate: "2–3 weeks",
    title: "API Rate Limiter Service",
    tagline: "Build the thing that stops people from spamming your API — with a live dashboard.",
    twist: "Every serious API limits how many requests a user can make per minute. This project builds that system from scratch and adds a live dashboard that shows request patterns in real time.",
    learns: [
      "Token bucket algorithm — a classic computer science pattern for controlling how fast something can happen",
      "Redis TTL keys — storing temporary data in Redis that automatically deletes itself after a set time",
      "Middleware patterns — wrapping your API routes with reusable logic that runs before each request",
    ],
    prereqs: ["Node.js or Python — you can build a basic server", "Basic Redis — you know it's a fast key-value store"],
    stack: ["Node.js", "Redis", "Express", "React", "Docker"],
    tools: ["Redis", "Docker", "Railway"],
    links: { github: "https://github.com/search?q=rate+limiter+redis+nodejs", youtube: "https://youtube.com/results?search_query=rate+limiting+redis+node", dribbble: "https://dribbble.com/search/api+dashboard" },
  },
  {
    id: 8, category: "ML/AI", difficulty: "Easy", timeEstimate: "2–3 weeks",
    title: "Mood-Based Spotify Sorter",
    tagline: "Connects to your Spotify and sorts your liked songs into mood playlists automatically.",
    twist: "Spotify secretly stores technical data about every song — its energy level, danceability, tempo. This project reads all that data and groups your songs into moods using a clustering algorithm. No expensive AI API needed — just maths.",
    learns: [
      "Spotify OAuth — connecting to a user's Spotify account securely to read their data",
      "Audio feature vectors — the numbers Spotify stores per song that describe how it sounds",
      "K-means clustering — an algorithm that groups similar things together automatically without being told what the groups are",
    ],
    prereqs: ["Python or JS basics — you can write a script that calls an API"],
    stack: ["Python", "Spotify API", "Scikit-learn", "React", "Flask"],
    tools: ["Python", "Flask", "Vercel"],
    links: { github: "https://github.com/search?q=spotify+mood+playlist+clustering", youtube: "https://youtube.com/results?search_query=spotify+api+python+audio+features", dribbble: "https://dribbble.com/search/music+app+ui" },
  },
  {
    id: 9, category: "Systems", difficulty: "Medium", timeEstimate: "3–4 weeks",
    title: "Terminal Activity Monitor",
    tagline: "A live system monitor that runs in your terminal — like htop but with GPU support.",
    twist: "htop shows CPU and RAM. This shows GPU usage per process too — something even htop doesn't do cleanly. Building TUI apps is a rare skill that immediately signals systems programming knowledge.",
    learns: [
      "Ratatui TUI framework — a Rust library for drawing complex UIs entirely in the terminal using characters",
      "Async polling — checking system stats in the background repeatedly without blocking the rest of the app",
      "NVML GPU bindings — talking directly to NVIDIA's driver library to read per-process GPU usage",
    ],
    prereqs: ["Rust or C basics — you're comfortable with compiled languages", "Linux familiarity — you spend time in the terminal"],
    stack: ["Rust", "Tokio", "Ratatui", "NVML", "Cargo"],
    tools: ["Rust", "Linux", "Cargo"],
    links: { github: "https://github.com/search?q=tui+system+monitor+rust+ratatui", youtube: "https://youtube.com/results?search_query=rust+tui+ratatui+system+monitor", dribbble: "https://dribbble.com/search/terminal+dashboard" },
  },
  {
    id: 10, category: "Mobile", difficulty: "Easy", timeEstimate: "2–3 weeks",
    title: "Campus Event Radar",
    tagline: "Shows events happening within 500 metres of you — right now, on a map.",
    twist: "Unlike Eventbrite where dead listings pile up forever, every event here auto-expires when it ends. The database automatically deletes it. The geolocation queries use PostGIS — the same tech Uber and Tinder use for location features.",
    learns: [
      "PostGIS geolocation — a database extension that lets you run queries like 'find all events within 500m of this GPS coordinate'",
      "Push notifications — sending alerts to a user's phone even when the app is closed",
      "Real-time subscriptions — listening to the database for changes and updating the UI instantly without polling",
    ],
    prereqs: ["React Native basics — you've at least followed a mobile tutorial", "Supabase or Firebase exposure — you know what a real-time database is"],
    stack: ["React Native", "Supabase", "PostGIS", "Expo", "Mapbox"],
    tools: ["Expo", "Supabase", "Mapbox"],
    links: { github: "https://github.com/search?q=campus+event+app+react+native+supabase", youtube: "https://youtube.com/results?search_query=react+native+geolocation+supabase", dribbble: "https://dribbble.com/search/event+app+mobile" },
  },
  {
    id: 11, category: "Systems", difficulty: "Hard", timeEstimate: "5–6 weeks",
    title: "C++ Memory Profiler",
    tagline: "A tool that watches your C++ program and tells you exactly where it's wasting memory.",
    twist: "Instead of modifying the program you want to profile, this tool hooks into the system's memory functions using LD_PRELOAD — intercepting every malloc and free call without touching the original code. Same approach professional tools like Valgrind use.",
    learns: [
      "LD_PRELOAD hooking — a Linux trick where you load your own code before any other library, letting you intercept standard functions",
      "Symbol interposition — overriding a standard function like malloc with your own version that logs calls before passing them through",
      "Flame graphs — a visualisation that shows which functions are using the most memory, stacked by call depth",
    ],
    prereqs: ["C++ intermediate — you understand pointers and memory allocation", "Linux basics — you're comfortable with the terminal and compiling code"],
    stack: ["C++", "Python", "Linux", "Make", "GDB"],
    tools: ["GCC", "Valgrind", "GDB", "Linux"],
    links: { github: "https://github.com/search?q=c%2B%2B+memory+profiler+heap", youtube: "https://youtube.com/results?search_query=c%2B%2B+memory+profiler+tutorial", dribbble: "https://dribbble.com/search/developer+dashboard" },
  },
  {
    id: 12, category: "Backend", difficulty: "Medium", timeEstimate: "3–4 weeks",
    title: "Ruby on Rails Job Board",
    tagline: "A niche job board that emails you personalised digests when new roles match your filters.",
    twist: "It's not just a list of jobs. In the background, a worker process runs on a schedule, checks for new listings that match each user's saved filters, and sends personalised emails. That background processing is what separates a toy project from something that feels real.",
    learns: [
      "Rails MVC — Ruby on Rails' way of organising code into Models (data), Views (HTML) and Controllers (logic)",
      "Sidekiq background jobs — a system for running tasks outside the web request cycle, like sending emails or processing files",
      "ActionMailer — Rails' built-in tool for composing and sending HTML emails from your app",
    ],
    prereqs: ["Ruby basics — you can read and write basic Ruby syntax", "Basic SQL — you understand what SELECT, INSERT and JOIN do"],
    stack: ["Ruby on Rails", "PostgreSQL", "Sidekiq", "Redis", "Heroku"],
    tools: ["Rails", "Heroku", "Figma", "VS Code"],
    links: { github: "https://github.com/search?q=ruby+on+rails+job+board", youtube: "https://youtube.com/results?search_query=ruby+on+rails+job+board+tutorial", dribbble: "https://dribbble.com/search/job+board+ui" },
  },
  {
    id: 13, category: "Frontend", difficulty: "Medium", timeEstimate: "3–4 weeks",
    title: "Live Markdown Collaboration",
    tagline: "Two people can write in the same Markdown document at the same time — no conflicts.",
    twist: "The hard part isn't showing the text — it's figuring out what happens when two people type simultaneously. This uses operational transforms, the same algorithm Google Docs uses, to make sure everyone's changes merge correctly.",
    learns: [
      "Operational transforms — an algorithm that takes two conflicting edits and figures out how to apply both of them correctly",
      "WebSockets — a connection that stays open between browser and server so updates flow both ways instantly",
      "CodeMirror — a powerful in-browser code and text editor that you embed in your app",
    ],
    prereqs: ["React — you're comfortable with hooks and state", "Basic WebSockets — you've seen or used them once before"],
    stack: ["React", "Node.js", "WebSockets", "CodeMirror", "Supabase"],
    tools: ["VS Code", "Vercel", "Supabase"],
    links: { github: "https://github.com/search?q=realtime+markdown+editor+websocket", youtube: "https://youtube.com/results?search_query=collaborative+markdown+editor+react", dribbble: "https://dribbble.com/search/markdown+editor+ui" },
  },
  {
    id: 14, category: "ML/AI", difficulty: "Medium", timeEstimate: "3–4 weeks",
    title: "Code Smell Detector",
    tagline: "Paste any function and get plain-English feedback on what's wrong with it.",
    twist: "Generic AI just says 'this could be cleaner'. This is fine-tuned on real code review comments from open source projects, so its feedback sounds like an experienced developer actually reviewed your code.",
    learns: [
      "AST parsing — turning source code into a tree structure so you can analyse it programmatically instead of treating it as plain text",
      "Fine-tuning basics — taking an existing AI model and training it further on your own specific dataset to specialise its behaviour",
      "FastAPI — a Python framework for building web APIs that's fast to write and fast to run",
    ],
    prereqs: ["Python — you can write scripts and use pip packages", "Basic ML concepts — you know what training and inference mean"],
    stack: ["Python", "FastAPI", "OpenAI API", "React", "TypeScript"],
    tools: ["Python", "VS Code", "Vercel", "HuggingFace"],
    links: { github: "https://github.com/search?q=code+smell+detector+ml", youtube: "https://youtube.com/results?search_query=code+review+ai+python+openai", dribbble: "https://dribbble.com/search/code+editor+ui" },
  },
  {
    id: 15, category: "Mobile", difficulty: "Hard", timeEstimate: "5–6 weeks",
    title: "Swift Habit Tracker with ML",
    tagline: "Tracks your habits and predicts when you're about to break a streak before it happens.",
    twist: "Most habit apps remind you at a fixed time. This one learns your actual behaviour patterns and sends smarter nudges right when you're most likely to forget. The ML model runs on your phone — no server needed.",
    learns: [
      "CoreML — Apple's framework for running machine learning models directly on iPhone without an internet connection",
      "Create ML — Apple's drag-and-drop tool for training your own ML models on a Mac",
      "SwiftUI — Apple's modern way of building iOS app interfaces with much less code than the old approach",
    ],
    prereqs: ["Swift basics — you can follow a SwiftUI tutorial", "Xcode familiarity — you've opened and built an iOS project before"],
    stack: ["Swift", "SwiftUI", "CoreML", "Create ML", "CloudKit"],
    tools: ["Xcode", "Create ML", "Figma", "TestFlight"],
    links: { github: "https://github.com/search?q=swift+habit+tracker+coreml", youtube: "https://youtube.com/results?search_query=swiftui+coreml+habit+tracker", dribbble: "https://dribbble.com/search/habit+tracker+ios" },
  },
  {
    id: 16, category: "Backend", difficulty: "Hard", timeEstimate: "5–6 weeks",
    title: "Distributed Task Queue",
    tagline: "Build your own version of Celery — jobs run in the background across multiple workers.",
    twist: "When a web app needs to do something slow — like sending 10,000 emails — it can't make the user wait. It puts the job in a queue and a worker picks it up later. This project builds that whole system from scratch with automatic retries when something fails.",
    learns: [
      "Message brokers — software that sits between producers and consumers of tasks, storing jobs until a worker is ready",
      "Worker concurrency — running multiple tasks at the same time across different processes or machines",
      "Distributed systems basics — understanding the problems that appear when multiple computers try to coordinate on shared work",
    ],
    prereqs: ["Python or Go — you're comfortable with async programming", "Redis basics — you know it stores data in memory"],
    stack: ["Python", "Redis", "FastAPI", "Docker", "PostgreSQL"],
    tools: ["Docker", "Redis", "Railway", "VS Code"],
    links: { github: "https://github.com/search?q=distributed+task+queue+python+redis", youtube: "https://youtube.com/results?search_query=celery+redis+python+distributed+queue", dribbble: "https://dribbble.com/search/dashboard+monitoring" },
  },
  {
    id: 17, category: "Frontend", difficulty: "Easy", timeEstimate: "1–2 weeks",
    title: "GitHub Stats Card Generator",
    tagline: "Drop in any GitHub username and get a beautiful card you can embed in any README.",
    twist: "The card is generated as an SVG on the server — which means it works as a plain image URL inside GitHub READMEs without any JavaScript. That constraint teaches you a lot about how images and servers actually work.",
    learns: [
      "SVG generation — creating scalable vector graphics programmatically on the server instead of drawing them by hand",
      "GitHub API — reading public data about any GitHub user including their repos, stars and contribution streak",
      "Server-side rendering — generating HTML or images on the server before sending them to the browser",
    ],
    prereqs: ["Basic JavaScript — you understand functions, fetch and basic DOM", "HTML/CSS — you can write a webpage from scratch"],
    stack: ["Next.js", "GitHub API", "SVG", "Vercel"],
    tools: ["VS Code", "Vercel", "GitHub API"],
    links: { github: "https://github.com/search?q=github+stats+card+svg+generator", youtube: "https://youtube.com/results?search_query=github+readme+stats+card+tutorial", dribbble: "https://dribbble.com/search/github+profile+card" },
  },
  {
    id: 18, category: "Systems", difficulty: "Easy", timeEstimate: "1–2 weeks",
    title: "Shell History Analyser",
    tagline: "Reads your terminal history and shows your most-used commands as a visual dashboard.",
    twist: "Most developers have thousands of commands in their history but no idea what they actually do most. This groups them by project directory — so you can see different habits per repo. Small project, surprisingly insightful output.",
    learns: [
      "File parsing — reading and processing plain text files line by line to extract structured data",
      "CLI tool design — building command-line tools that feel professional with help text, flags and coloured output",
      "Data aggregation — grouping and counting raw data to find patterns and produce summaries",
    ],
    prereqs: ["Python or Bash basics — you can write a script that reads a file"],
    stack: ["Python", "Rich", "SQLite", "Click"],
    tools: ["Python", "Linux", "VS Code"],
    links: { github: "https://github.com/search?q=shell+history+analyser+python", youtube: "https://youtube.com/results?search_query=python+cli+tool+zsh+history", dribbble: "https://dribbble.com/search/terminal+dashboard" },
  },
  {
    id: 19, category: "ML/AI", difficulty: "Easy", timeEstimate: "1–2 weeks",
    title: "Local PDF Chat",
    tagline: "Ask questions about any PDF — runs completely on your machine, no internet needed.",
    twist: "ChatGPT sends your data to OpenAI's servers. This runs an AI model locally using Ollama, so nothing ever leaves your computer. It uses RAG — Retrieval Augmented Generation — one of the most in-demand AI skills right now.",
    learns: [
      "RAG pipeline — Retrieval Augmented Generation, a technique where you search your own documents first and feed the relevant bits to an AI",
      "Vector search — storing text as numbers and finding the most similar chunks to a question using maths",
      "Local LLMs — running AI language models on your own machine using tools like Ollama instead of paying for an API",
    ],
    prereqs: ["Python basics — you can install packages and run scripts"],
    stack: ["Python", "Ollama", "LangChain", "ChromaDB", "Streamlit"],
    tools: ["Python", "Ollama", "VS Code"],
    links: { github: "https://github.com/search?q=local+pdf+chat+ollama+rag", youtube: "https://youtube.com/results?search_query=local+llm+pdf+chat+ollama+langchain", dribbble: "https://dribbble.com/search/chat+ui+minimal" },
  },
  {
    id: 20, category: "Backend", difficulty: "Easy", timeEstimate: "1–2 weeks",
    title: "Webhook Debugger",
    tagline: "Captures incoming webhooks and lets you inspect and replay them instantly.",
    twist: "When you're building something that receives webhooks — like Stripe payments or GitHub events — debugging is painful because you can't see what was sent. This creates a temporary URL, captures every request, and lets you replay any of them with one click.",
    learns: [
      "HTTP tunneling basics — exposing a local server to the internet so external services can send it requests",
      "Request logging — capturing and storing the full details of every HTTP request including headers and body",
      "WebSockets for live feed — pushing new webhook arrivals to the browser in real time without refreshing",
    ],
    prereqs: ["Node.js basics — you can build a simple Express server", "Basic HTTP knowledge — you know what headers, status codes and request bodies are"],
    stack: ["Node.js", "Express", "WebSockets", "SQLite", "React"],
    tools: ["VS Code", "Railway", "Ngrok"],
    links: { github: "https://github.com/search?q=webhook+debugger+nodejs", youtube: "https://youtube.com/results?search_query=webhook+inspector+nodejs+tutorial", dribbble: "https://dribbble.com/search/developer+tool+ui" },
  },
];

const CATEGORIES   = ["All", "Frontend", "Backend", "ML/AI", "Systems", "Mobile"];
const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];
const TIME_RANGES  = ["All", "0–2 weeks", "2–4 weeks", "4+ weeks"];
const ALL_STACK    = [...new Set(IDEAS.flatMap(i => i.stack))].sort();
const DIFF_COLOR   = { Easy: "#3dd68c", Medium: "#e8a838", Hard: "#e5484d" };
const CAT_COLOR    = { Frontend: "#5b8af5", Backend: "#9b74f5", "ML/AI": "#e8a838", Systems: "#e5484d", Mobile: "#3dd68c" };

function weeksNum(t) { const n = parseInt(t); return isNaN(n) ? 99 : n; }
function matchTime(estimate, range) {
  if (range === "All") return true;
  const w = weeksNum(estimate);
  if (range === "0–2 weeks") return w <= 2;
  if (range === "2–4 weeks") return w > 2 && w <= 4;
  if (range === "4+ weeks")  return w > 4;
  return true;
}

function InfoBox({ label, accent, surf, border, children, full }) {
  return (
    <div style={{ background: surf, border: `1px solid ${border}`, borderRadius: 8, padding: "14px 16px", borderTop: `2px solid ${accent}`, gridColumn: full ? "1 / -1" : undefined }}>
      <div style={{ fontSize: 10, fontWeight: 600, color: accent, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10 }}>{label}</div>
      {children}
    </div>
  );
}

async function fetchBuildPlan(idea) {
  const prompt = `You are a senior developer helping a beginner student start building a portfolio project.

Project: ${idea.title}
Description: ${idea.tagline}
Tech stack: ${idea.stack.join(", ")}
Difficulty: ${idea.difficulty}

Give them a practical kickstart. Respond ONLY with a valid JSON object in exactly this format, no markdown, no extra text:
{
  "install": ["item 1", "item 2", "item 3"],
  "steps": [
    {"num": 1, "title": "Short title", "desc": "One plain-English sentence explaining what to do and why."},
    {"num": 2, "title": "Short title", "desc": "One plain-English sentence explaining what to do and why."},
    {"num": 3, "title": "Short title", "desc": "One plain-English sentence explaining what to do and why."}
  ],
  "chatgptPrompt": "A ready-to-paste ChatGPT prompt that asks for help starting this specific project, mentioning the stack and what the student wants to build first."
}`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await res.json();
  const raw = data.content?.map(b => b.text || "").join("") || "";
  const clean = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

export default function App() {
  const [dark, setDark]               = useState(true);
  const [query, setQuery]             = useState("");
  const [cat, setCat]                 = useState("All");
  const [diff, setDiff]               = useState("All");
  const [time, setTime]               = useState("All");
  const [stackFilter, setStackFilter] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [detail, setDetail]           = useState(null);
  const [loggedIn, setLoggedIn]       = useState(false);
  const [showAuth, setShowAuth]       = useState(false);
  const [authTab, setAuthTab]         = useState("login");
  const [likes, setLikes]             = useState({});
  const [dislikes, setDislikes]       = useState({});
  const [copied, setCopied]           = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [showLinks, setShowLinks]     = useState(false);
  const [showReport, setShowReport]   = useState(false);
  const [reportText, setReportText]   = useState("");
  const [reportSent, setReportSent]   = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [browseHistory, setBrowseHistory] = useState([]);
  const [buildPlan, setBuildPlan]     = useState(null);
  const [buildLoading, setBuildLoading] = useState(false);
  const [buildError, setBuildError]   = useState(false);
  const [showBuild, setShowBuild]     = useState(false);
  const inputRef = useRef();

  const bg     = dark ? "#0e0e10" : "#fafafa";
  const surf   = dark ? "#141416" : "#ffffff";
  const surf2  = dark ? "#1a1a1d" : "#f4f4f5";
  const border = dark ? "#27272a" : "#e4e4e7";
  const text   = dark ? "#fafafa" : "#09090b";
  const muted  = dark ? "#71717a" : "#71717a";
  const subtle = dark ? "#3f3f46" : "#d4d4d8";

  const filtered = IDEAS.filter(idea => {
    if (dislikes[idea.id]) return false;
    if (cat !== "All" && idea.category !== cat) return false;
    if (diff !== "All" && idea.difficulty !== diff) return false;
    if (!matchTime(idea.timeEstimate, time)) return false;
    if (stackFilter.length && !stackFilter.some(t => idea.stack.includes(t))) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return idea.title.toLowerCase().includes(q) ||
        idea.tagline.toLowerCase().includes(q) ||
        idea.stack.some(s => s.toLowerCase().includes(q)) ||
        idea.category.toLowerCase().includes(q);
    }
    return true;
  });

  const related = detail
    ? IDEAS.filter(i => i.id !== detail.id && (i.category === detail.category || i.stack.some(s => detail.stack.includes(s)))).slice(0, 3)
    : [];

  function openIdea(idea) {
    if (!loggedIn) { setShowAuth(true); return; }
    setDetail(idea);
    setShowLinks(false);
    setShowBuild(false);
    setBuildPlan(null);
    setBuildError(false);
    setBrowseHistory(p => [idea, ...p.filter(x => x.id !== idea.id)].slice(0, 5));
  }
  function doSearch(v) {
    setQuery(v);
    if (v.trim() && loggedIn) setSearchHistory(p => [v.trim(), ...p.filter(x => x !== v.trim())].slice(0, 6));
  }
  function copy(idea) {
    navigator.clipboard.writeText(`${idea.title}\n${idea.tagline}\nStack: ${idea.stack.join(", ")}\nDifficulty: ${idea.difficulty} · ${idea.timeEstimate}`);
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  }
  function toggleLike(id) {
    if (!loggedIn) { setShowAuth(true); return; }
    setLikes(p => ({ ...p, [id]: !p[id] }));
    setDislikes(p => ({ ...p, [id]: false }));
  }
  function toggleDislike(id) {
    if (!loggedIn) { setShowAuth(true); return; }
    setDislikes(p => ({ ...p, [id]: !p[id] }));
    setLikes(p => ({ ...p, [id]: false }));
    if (detail?.id === id) setDetail(null);
  }
  async function handleBuildWithAI() {
    if (buildPlan) { setShowBuild(!showBuild); return; }
    setShowBuild(true);
    setBuildLoading(true);
    setBuildError(false);
    try {
      const plan = await fetchBuildPlan(detail);
      setBuildPlan(plan);
    } catch {
      setBuildError(true);
    } finally {
      setBuildLoading(false);
    }
  }
  async function submitReport() {
    if (!reportText.trim()) return;
    try {
      await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: reportText }),
      });
    } catch (_) {}
    setReportSent(true);
    setReportText("");
    setTimeout(() => { setShowReport(false); setReportSent(false); }, 2000);
  }

  const activeFilters = (diff !== "All" ? 1 : 0) + (time !== "All" ? 1 : 0) + stackFilter.length;

  const mk = {
    btn: (x = {}) => ({ background: "none", border: `1px solid ${border}`, borderRadius: 6, padding: "5px 12px", fontSize: 13, color: muted, cursor: "pointer", fontFamily: "inherit", display: "inline-flex", alignItems: "center", gap: 6, lineHeight: 1.4, ...x }),
    tag: (c) => ({ display: "inline-flex", alignItems: "center", gap: 5, padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600, background: c + "14", color: c, border: `1px solid ${c}22` }),
    chip: { padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 500, background: surf2, border: `1px solid ${border}`, color: muted },
    lbl: { fontSize: 11, fontWeight: 600, color: muted, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 8, display: "block" },
    inp: { background: surf2, border: `1px solid ${border}`, borderRadius: 7, padding: "9px 12px", fontSize: 13, fontFamily: "inherit", color: text, outline: "none", width: "100%" },
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    a { color: inherit; text-decoration: none; }
    input, textarea { outline: none; font-family: inherit; }
    input::placeholder, textarea::placeholder { color: ${muted}; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: ${subtle}; border-radius: 4px; }
    @keyframes fadeIn { from { opacity:0; transform:translateY(5px); } to { opacity:1; transform:translateY(0); } }
    @keyframes slideDown { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
    @keyframes spin { to { transform: rotate(360deg); } }
    .hov-card { transition: border-color 0.13s; }
    .hov-card:hover { border-color: ${subtle} !important; }
    .hov-row:hover { background: ${surf2} !important; }
    .spin { animation: spin 0.8s linear infinite; display: inline-block; }
  `;

  const NavBar = ({ left, right }) => (
    <div style={{ height: 52, borderBottom: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 32px", position: "sticky", top: 0, background: bg, zIndex: 30 }}>
      {left}
      <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: -0.3 }}>portforge</span>
      {right}
    </div>
  );

  const Footer = () => (
    <footer style={{ borderTop: `1px solid ${border}`, marginTop: 64, padding: "28px 0", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: text, marginBottom: 3 }}>portforge</div>
        <div style={{ fontSize: 12, color: muted }}>Built for students who want to stand out.</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <a href="mailto:your@email.com" style={{ fontSize: 12, color: muted }}
          onMouseEnter={e => e.target.style.color = text} onMouseLeave={e => e.target.style.color = muted}>
          your@email.com
        </a>
        <button onClick={() => setShowReport(true)} style={mk.btn({ fontSize: 12, padding: "4px 10px" })}>Report an issue</button>
        <a href="https://buymeacoffee.com" target="_blank" rel="noopener noreferrer"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#FFDD00", color: "#000", borderRadius: 6, padding: "6px 14px", fontSize: 12, fontWeight: 600 }}>
          ☕ Buy me a coffee
        </a>
      </div>
    </footer>
  );

  // ── DETAIL PAGE ──────────────────────────────────────────────────────────
  if (detail) {
    const idea = detail;
    const dc = DIFF_COLOR[idea.difficulty];
    const cc = CAT_COLOR[idea.category];
    return (
      <div style={{ background: bg, minHeight: "100vh", color: text, fontFamily: "'Inter', system-ui, sans-serif", fontSize: 14 }}>
        <style>{css}</style>
        <NavBar
          left={<button onClick={() => setDetail(null)} style={mk.btn()}>← Back</button>}
          right={
            <button onClick={() => copy(idea)} style={mk.btn({ color: copied ? "#3dd68c" : muted, borderColor: copied ? "#3dd68c44" : border })}>
              {copied ? "✓ Copied" : "Copy"}
            </button>
          }
        />

        <div style={{ maxWidth: 640, margin: "0 auto", padding: "44px 32px 0" }}>
          {/* Tags */}
          <div style={{ display: "flex", gap: 7, marginBottom: 16, flexWrap: "wrap" }}>
            <span style={mk.tag(cc)}>{idea.category}</span>
            <span style={mk.tag(dc)}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: dc, display: "inline-block" }} />
              {idea.difficulty}
            </span>
            <span style={mk.tag(muted)}>⏱ {idea.timeEstimate}</span>
          </div>

          <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: -0.5, lineHeight: 1.25, marginBottom: 8 }}>{idea.title}</h1>
          <p style={{ fontSize: 14, color: muted, lineHeight: 1.65, marginBottom: 32 }}>{idea.tagline}</p>

          {/* Info grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
            <InfoBox label="The Twist" accent={cc} surf={surf} border={border} full>
              <p style={{ fontSize: 13, color: text, lineHeight: 1.7 }}>{idea.twist}</p>
            </InfoBox>

            <InfoBox label="What you'll learn" accent="#5b8af5" surf={surf} border={border} full>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {idea.learns.map(l => {
                  const [title, ...rest] = l.split(" — ");
                  return (
                    <div key={l} style={{ display: "flex", gap: 10 }}>
                      <span style={{ color: "#5b8af5", fontSize: 8, marginTop: 5, flexShrink: 0 }}>●</span>
                      <div>
                        <span style={{ fontSize: 13, fontWeight: 600, color: text }}>{title}</span>
                        {rest.length > 0 && <span style={{ fontSize: 13, color: muted }}> — {rest.join(" — ")}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </InfoBox>

            <InfoBox label="Prerequisites" accent={muted} surf={surf} border={border} full>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {idea.prereqs.map(p => {
                  const [title, ...rest] = p.split(" — ");
                  return (
                    <div key={p} style={{ display: "flex", gap: 10 }}>
                      <span style={{ color: muted, fontSize: 8, marginTop: 5, flexShrink: 0 }}>●</span>
                      <div>
                        <span style={{ fontSize: 13, fontWeight: 600, color: text }}>{title}</span>
                        {rest.length > 0 && <span style={{ fontSize: 13, color: muted }}> — {rest.join(" — ")}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </InfoBox>

            <InfoBox label="Tech Stack" accent="#5b8af5" surf={surf} border={border}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {idea.stack.map(s => (
                  <span key={s} style={{ ...mk.chip, color: text, fontSize: 12, fontWeight: 500 }}>{s}</span>
                ))}
              </div>
            </InfoBox>

            <InfoBox label="Tools" accent={muted} surf={surf} border={border}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {idea.tools.map(t => (
                  <span key={t} style={{ ...mk.chip, fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${t.toLowerCase().replace(/[\s.+]/g, "")}/${t.toLowerCase().replace(/[\s.+]/g, "")}-original.svg`}
                      alt="" width={13} height={13} style={{ objectFit: "contain", opacity: 0.6 }} onError={e => e.target.style.display = "none"} />
                    {t}
                  </span>
                ))}
              </div>
            </InfoBox>
          </div>

          {/* Action row: Links · Build with AI · Like · Dislike */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, gap: 8, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 8 }}>
              {/* Links */}
              <div style={{ position: "relative" }}>
                <button onClick={() => { setShowLinks(!showLinks); setShowBuild(false); }} style={mk.btn({ color: showLinks ? text : muted })}>Links ↓</button>
                {showLinks && (
                  <div style={{ position: "absolute", left: 0, top: "calc(100% + 6px)", background: surf, border: `1px solid ${border}`, borderRadius: 8, padding: 6, width: 210, zIndex: 50, boxShadow: "0 8px 32px #00000066" }}>
                    {[
                      { icon: "↗", label: "GitHub Examples",     url: idea.links.github },
                      { icon: "▶", label: "YouTube Tutorials",   url: idea.links.youtube },
                      { icon: "◈", label: "Design Inspiration",  url: idea.links.dribbble },
                      { icon: "$", label: "$200 Hosting Credit", url: "https://digitalocean.com", green: true },
                    ].map(l => (
                      <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="hov-row"
                        style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 6, fontSize: 13, color: l.green ? "#3dd68c" : text, background: "transparent" }}>
                        <span style={{ color: muted, fontSize: 11, width: 14, textAlign: "center" }}>{l.icon}</span>
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Build with AI */}
              <button onClick={() => { handleBuildWithAI(); setShowLinks(false); }}
                style={mk.btn({ color: showBuild ? text : muted, borderColor: showBuild ? subtle : border, background: showBuild ? surf2 : "transparent" })}>
                {buildLoading ? <span className="spin">◌</span> : "✦"} Build with AI
              </button>
            </div>

            {/* Like / Dislike */}
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => toggleLike(idea.id)}
                style={mk.btn({ color: likes[idea.id] ? "#3dd68c" : muted, borderColor: likes[idea.id] ? "#3dd68c44" : border, background: likes[idea.id] ? "#3dd68c0e" : "transparent" })}>
                👍 {likes[idea.id] ? "Liked" : "Like"}
              </button>
              <button onClick={() => toggleDislike(idea.id)}
                style={mk.btn({ color: dislikes[idea.id] ? "#e5484d" : muted, borderColor: dislikes[idea.id] ? "#e5484d44" : border, background: dislikes[idea.id] ? "#e5484d0e" : "transparent" })}>
                👎 Not for me
              </button>
            </div>
          </div>

          {/* Build with AI Panel */}
          {showBuild && (
            <div style={{ border: `1px solid ${border}`, borderRadius: 8, padding: "18px 20px", marginBottom: 16, background: surf, animation: "slideDown 0.2s ease", borderTop: `2px solid #9b74f5` }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: "#9b74f5", letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 14 }}>✦ Build with AI</div>

              {buildLoading && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, color: muted, fontSize: 13 }}>
                  <span className="spin">◌</span> Generating your starter plan…
                </div>
              )}

              {buildError && (
                <div style={{ fontSize: 13, color: "#e5484d" }}>Something went wrong. Try again in a moment.</div>
              )}

              {buildPlan && !buildLoading && (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

                  {/* Install */}
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: muted, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10 }}>Install first</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {buildPlan.install.map(item => (
                        <span key={item} style={{ ...mk.chip, color: text, fontSize: 12, fontWeight: 500 }}>{item}</span>
                      ))}
                    </div>
                  </div>

                  {/* Steps */}
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: muted, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10 }}>3 steps to start</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {buildPlan.steps.map(step => (
                        <div key={step.num} style={{ display: "flex", gap: 12 }}>
                          <div style={{ width: 22, height: 22, borderRadius: "50%", border: `1.5px solid #9b74f5`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#9b74f5", flexShrink: 0, marginTop: 1 }}>{step.num}</div>
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 600, color: text, marginBottom: 2 }}>{step.title}</div>
                            <div style={{ fontSize: 13, color: muted, lineHeight: 1.6 }}>{step.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ChatGPT prompt */}
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: muted, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10 }}>Ready-to-paste ChatGPT prompt</div>
                    <div style={{ background: surf2, border: `1px solid ${border}`, borderRadius: 8, padding: "12px 14px", fontSize: 13, color: text, lineHeight: 1.65, marginBottom: 10 }}>
                      {buildPlan.chatgptPrompt}
                    </div>
                    <button
                      onClick={() => { navigator.clipboard.writeText(buildPlan.chatgptPrompt); setCopiedPrompt(true); setTimeout(() => setCopiedPrompt(false), 1800); }}
                      style={mk.btn({ fontSize: 12, color: copiedPrompt ? "#3dd68c" : muted, borderColor: copiedPrompt ? "#3dd68c44" : border })}>
                      {copiedPrompt ? "✓ Copied" : "Copy prompt"}
                    </button>
                  </div>

                </div>
              )}
            </div>
          )}

          {/* Related */}
          {related.length > 0 && (
            <>
              <div style={{ height: 1, background: border, marginBottom: 24 }} />
              <span style={mk.lbl}>Related ideas</span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                {related.map(r => (
                  <div key={r.id} className="hov-card" onClick={() => openIdea(r)}
                    style={{ border: `1px solid ${border}`, borderRadius: 8, padding: "14px 16px", cursor: "pointer" }}>
                    <div style={{ fontSize: 11, color: CAT_COLOR[r.category], fontWeight: 600, marginBottom: 5 }}>{r.category}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: text, marginBottom: 4 }}>{r.title}</div>
                    <div style={{ fontSize: 12, color: muted, lineHeight: 1.5 }}>{r.tagline}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          <Footer />
        </div>
      </div>
    );
  }

  // ── HOME PAGE ────────────────────────────────────────────────────────────
  return (
    <div style={{ background: bg, minHeight: "100vh", color: text, fontFamily: "'Inter', system-ui, sans-serif", fontSize: 14 }}>
      <style>{css}</style>
      <NavBar
        left={<span style={{ opacity: 0, fontSize: 13 }}>portforge</span>}
        right={
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button onClick={() => setDark(!dark)} style={mk.btn({ padding: "5px 10px" })}>{dark ? "☀" : "☾"}</button>
            {loggedIn ? (
              <>
                <div style={{ width: 28, height: 28, borderRadius: 6, background: surf2, border: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: text }}>You</div>
                <button onClick={() => setLoggedIn(false)} style={mk.btn()}>Sign out</button>
              </>
            ) : (
              <>
                <button onClick={() => { setShowAuth(true); setAuthTab("login"); }} style={mk.btn()}>Log in</button>
                <button onClick={() => { setShowAuth(true); setAuthTab("signup"); }} style={mk.btn({ background: text, color: bg, borderColor: text, fontWeight: 500 })}>Sign up</button>
              </>
            )}
          </div>
        }
      />

      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ padding: "56px 0 36px", maxWidth: 500 }}>
          <h1 style={{ fontSize: 30, fontWeight: 600, letterSpacing: -0.8, lineHeight: 1.2, marginBottom: 10 }}>Find your next portfolio project.</h1>
          <p style={{ fontSize: 14, color: muted, lineHeight: 1.6 }}>No to-do lists. No weather apps. Ideas that make recruiters stop scrolling.</p>
        </div>

        <div style={{ position: "relative", maxWidth: 500, marginBottom: 24 }}>
          <span style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: muted, pointerEvents: "none", fontSize: 15 }}>⌕</span>
          <input ref={inputRef} value={query} onChange={e => doSearch(e.target.value)}
            placeholder="Search by tech, category, or keyword…"
            style={{ width: "100%", background: surf, border: `1px solid ${border}`, borderRadius: 8, padding: "9px 36px 9px 36px", fontSize: 14, color: text, fontFamily: "inherit" }}
            onFocus={e => e.target.style.borderColor = subtle}
            onBlur={e => e.target.style.borderColor = border}
          />
          {query && <button onClick={() => setQuery("")} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: muted, cursor: "pointer", fontSize: 18 }}>×</button>}
        </div>

        {loggedIn && searchHistory.length > 0 && !query && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18, alignItems: "center" }}>
            <span style={{ fontSize: 11, color: muted }}>Recent:</span>
            {searchHistory.map(h => <button key={h} onClick={() => setQuery(h)} style={mk.btn({ fontSize: 12, padding: "3px 10px" })}>{h}</button>)}
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          <div style={{ display: "flex", background: surf2, border: `1px solid ${border}`, borderRadius: 7, padding: 3, gap: 2 }}>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCat(c)}
                style={{ padding: "4px 12px", borderRadius: 5, border: "none", background: cat === c ? surf : "transparent", color: cat === c ? text : muted, fontSize: 12, fontWeight: cat === c ? 500 : 400, cursor: "pointer", fontFamily: "inherit" }}>
                {c}
              </button>
            ))}
          </div>
          <button onClick={() => setShowFilters(!showFilters)} style={mk.btn({ color: activeFilters > 0 ? text : muted, borderColor: activeFilters > 0 ? subtle : border })}>
            Filters{activeFilters > 0 ? ` (${activeFilters})` : ""}
          </button>
          <span style={{ fontSize: 12, color: muted, marginLeft: "auto" }}>{filtered.length} ideas</span>
        </div>

        {showFilters && (
          <div style={{ border: `1px solid ${border}`, borderRadius: 8, padding: 20, marginBottom: 20, background: surf }}>
            <div style={{ marginBottom: 18 }}>
              <span style={mk.lbl}>Difficulty</span>
              <div style={{ display: "flex", gap: 6 }}>
                {DIFFICULTIES.map(d => (
                  <button key={d} onClick={() => setDiff(d)}
                    style={mk.btn({ fontSize: 12, color: diff === d ? (DIFF_COLOR[d] || text) : muted, borderColor: diff === d ? ((DIFF_COLOR[d] || text) + "44") : border, background: diff === d ? ((DIFF_COLOR[d] || text) + "10") : "transparent" })}>
                    {d !== "All" && <span style={{ width: 5, height: 5, borderRadius: "50%", background: DIFF_COLOR[d], display: "inline-block" }} />}
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 18 }}>
              <span style={mk.lbl}>Time to build</span>
              <div style={{ display: "flex", gap: 6 }}>
                {TIME_RANGES.map(t => (
                  <button key={t} onClick={() => setTime(t)}
                    style={mk.btn({ fontSize: 12, color: time === t ? text : muted, borderColor: time === t ? subtle : border, background: time === t ? surf2 : "transparent" })}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span style={mk.lbl}>Stack</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {ALL_STACK.map(t => (
                  <button key={t} onClick={() => setStackFilter(p => p.includes(t) ? p.filter(x => x !== t) : [...p, t])}
                    style={mk.btn({ fontSize: 12, padding: "4px 10px", color: stackFilter.includes(t) ? text : muted, borderColor: stackFilter.includes(t) ? subtle : border, background: stackFilter.includes(t) ? surf2 : "transparent" })}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {filtered.length === 0 ? (
          <div style={{ padding: "60px 0", textAlign: "center" }}>
            <p style={{ fontSize: 14, color: muted, marginBottom: 12 }}>No ideas match your filters.</p>
            <button onClick={() => { setQuery(""); setCat("All"); setDiff("All"); setTime("All"); setStackFilter([]); }} style={mk.btn({ margin: "0 auto" })}>Clear filters</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 1, border: `1px solid ${border}`, borderRadius: 8, overflow: "hidden" }}>
            {filtered.map((idea, i) => {
              const dc = DIFF_COLOR[idea.difficulty];
              const cc = CAT_COLOR[idea.category];
              return (
                <div key={idea.id} className="hov-card" onClick={() => openIdea(idea)}
                  style={{ padding: "20px 22px", background: surf, borderRight: `1px solid ${border}`, borderBottom: `1px solid ${border}`, cursor: "pointer", animation: `fadeIn 0.22s ease ${Math.min(i, 7) * 0.04}s both`, position: "relative" }}>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                    <span style={mk.tag(cc)}>{idea.category}</span>
                    <span style={mk.tag(dc)}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: dc, display: "inline-block" }} />
                      {idea.difficulty}
                    </span>
                  </div>
                  <h3 style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.3, marginBottom: 5, lineHeight: 1.3 }}>{idea.title}</h3>
                  <p style={{ fontSize: 12, color: muted, lineHeight: 1.55, marginBottom: 14 }}>{idea.tagline}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                      {idea.stack.slice(0, 3).map(s => <span key={s} style={mk.chip}>{s}</span>)}
                      {idea.stack.length > 3 && <span style={{ ...mk.chip, color: subtle }}>+{idea.stack.length - 3}</span>}
                    </div>
                    <span style={{ fontSize: 11, color: subtle, whiteSpace: "nowrap", marginLeft: 8 }}>⏱ {idea.timeEstimate}</span>
                  </div>
                  {!loggedIn && (
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 52, background: `linear-gradient(transparent, ${surf})`, display: "flex", alignItems: "flex-end", padding: "0 22px 10px" }}>
                      <span style={{ fontSize: 11, color: muted }}>🔒 Log in to see full details</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {loggedIn && browseHistory.length > 0 && (
          <div style={{ marginTop: 44 }}>
            <span style={mk.lbl}>Recently viewed</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {browseHistory.map(b => (
                <button key={b.id} onClick={() => openIdea(b)}
                  style={mk.btn({ flexDirection: "column", alignItems: "flex-start", gap: 2, padding: "10px 14px", borderRadius: 7 })}>
                  <span style={{ fontSize: 10, color: CAT_COLOR[b.category], fontWeight: 600 }}>{b.category}</span>
                  <span style={{ fontSize: 13, color: text, fontWeight: 500 }}>{b.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <Footer />
      </div>

      {/* Report modal */}
      {showReport && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={() => { setShowReport(false); setReportSent(false); setReportText(""); }}>
          <div onClick={e => e.stopPropagation()}
            style={{ background: surf, border: `1px solid ${border}`, borderRadius: 12, padding: "28px 32px", width: "100%", maxWidth: 380, boxShadow: "0 24px 64px #00000088" }}>
            {reportSent ? (
              <div style={{ textAlign: "center", padding: "12px 0" }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>✓</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#3dd68c" }}>Report sent</div>
                <div style={{ fontSize: 13, color: muted, marginTop: 4 }}>Thanks for the feedback.</div>
              </div>
            ) : (
              <>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Report an issue</div>
                <div style={{ fontSize: 13, color: muted, marginBottom: 20 }}>Found something wrong? Describe it and we'll look into it.</div>
                <textarea value={reportText} onChange={e => setReportText(e.target.value)}
                  placeholder="What's the issue?"
                  style={{ ...mk.inp, resize: "vertical", minHeight: 100, marginBottom: 12 }} />
                <button onClick={submitReport}
                  style={{ width: "100%", background: text, color: bg, border: "none", borderRadius: 7, padding: "10px", fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "inherit", marginBottom: 8, opacity: reportText.trim() ? 1 : 0.4 }}>
                  Submit
                </button>
                <button onClick={() => { setShowReport(false); setReportText(""); }}
                  style={{ width: "100%", background: "transparent", color: muted, border: `1px solid ${border}`, borderRadius: 7, padding: "9px", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Auth modal */}
      {showAuth && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={() => setShowAuth(false)}>
          <div onClick={e => e.stopPropagation()}
            style={{ background: surf, border: `1px solid ${border}`, borderRadius: 12, padding: "28px 32px", width: "100%", maxWidth: 360, boxShadow: "0 24px 64px #00000088" }}>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{authTab === "login" ? "Welcome back" : "Create account"}</div>
            <div style={{ fontSize: 13, color: muted, marginBottom: 22 }}>{authTab === "login" ? "Log in to unlock full project details." : "Sign up to save ideas and history."}</div>
            <div style={{ display: "flex", borderBottom: `1px solid ${border}`, marginBottom: 18 }}>
              {["login", "signup"].map(t => (
                <button key={t} onClick={() => setAuthTab(t)}
                  style={{ flex: 1, padding: "7px 0", border: "none", background: "transparent", fontFamily: "inherit", fontSize: 13, fontWeight: 500, cursor: "pointer", color: authTab === t ? text : muted, borderBottom: `2px solid ${authTab === t ? text : "transparent"}`, marginBottom: -1 }}>
                  {t === "login" ? "Log in" : "Sign up"}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 14 }}>
              {authTab === "signup" && <input placeholder="Name" style={mk.inp} />}
              <input placeholder="Email" style={mk.inp} />
              <input type="password" placeholder="Password" style={mk.inp} />
            </div>
            <button onClick={() => { setLoggedIn(true); setShowAuth(false); }}
              style={{ width: "100%", background: text, color: bg, border: "none", borderRadius: 7, padding: "10px", fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "inherit", marginBottom: 8 }}>
              {authTab === "login" ? "Log in" : "Create account"}
            </button>
            <button onClick={() => setShowAuth(false)}
              style={{ width: "100%", background: "transparent", color: muted, border: `1px solid ${border}`, borderRadius: 7, padding: "9px", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
