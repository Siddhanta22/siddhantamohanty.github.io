import { Brain, Film, Zap, Mail, Mic, Rewind, Compass } from 'lucide-react';

// Single source of truth for the Projects and Experience sections, and for the
// skill -> evidence links in Skills.
// `alsoUsed` lists skills an item really used that are too minor or implied to
// show on its card (HTML/CSS, the runtime under a framework, concepts). Only the
// Skills section reads it.
export const projects = [
  {
    id: 1,
    title: "Self-Heal System",
    role: "HCL Internship Hackathon",
    teaser: "Errors reach Slack already explained, with a suggested fix.",
    summary: "Most debugging time goes to reading, not fixing. Self-Heal automates that first pass. Lock timeouts, deadlocks and dropped connections are retried up to three times. Anything still failing is classified by SQLSTATE, matched against past errors with FAISS, and explained by an LLM, then posted to Slack with a severity level and a suggested fix. Engineers can ask follow-up questions in the thread and record what fixed it, so the next similar error starts from that answer.",
    technologies: ["Python", "Flask", "LangChain", "FAISS", "RAG", "PostgreSQL", "OpenAI", "Slack"],
    alsoUsed: ["LLMs", "SQL", "REST APIs", "HTML5", "CSS3"],
    impact: "Testing exposed two failure cases: message-based classification misfiled a lock timeout as a connection problem, and FAISS returned similar incidents even when none were relevant. I switched classification to SQLSTATE codes and added a distance threshold, so unrelated incidents are filtered out and novel errors fall back to the model's own knowledge. Severity and retry decisions come from fixed rules, never the LLM.",
    github: "https://github.com/Siddhanta22/Self-Healing-System",
    live: null,
    icon: Brain,
    screenshots: ["/self-healing-workflow.jpg", "/self-healing-dashboard.jpg", "/self-healing-errors.jpg"]
  },
  {
    id: 10,
    title: "Rewind",
    role: "Personal Project",
    teaser: "Replays agent workflows with zero LLM calls, 32x faster on the demo.",
    summary: "An LLM-driven browser agent built on Claude tool-calling and Playwright that completes multi-step workflows on a demo banking app from accessibility-tree snapshots, then compiles successful runs into typed, versioned replay artifacts. When the UI changes, self-healing repairs broken steps, reaching up to 92% replay success.",
    technologies: ["Python", "Playwright", "Pydantic", "Claude API", "MCP"],
    alsoUsed: ["LLMs", "AI Agents", "Tool Calling"],
    impact: "The deterministic replay engine reruns recorded workflows with zero LLM calls — 0.41s versus 13.1s with an LLM in the loop, a 32x speedup — and is exposed to AI agents through an MCP server with action allowlisting, approval gating, and secret redaction.",
    github: "https://github.com/Siddhanta22/Rewind",
    live: null,
    icon: Rewind,
  },
  {
    id: 11,
    title: "Scout",
    role: "Personal Project",
    teaser: "Finds and ranks nonprofits for student consulting clubs from public IRS 990 data.",
    summary: "A prospecting tool for student consulting groups: search the public IRS Form 990 dataset through ProPublica's Nonprofit Explorer API, shortlist organizations, and track outreach status and notes. Each prospect gets a transparent 0–100 fit score built from revenue band, cause area, and revenue trend, with the reasons shown.",
    technologies: ["TypeScript", "Express", "Prisma", "SQLite", "Vitest"],
    alsoUsed: ["Node.js", "REST APIs", "HTML5", "CSS3"],
    impact: "Caches filings with a TTL and serves stale data if the upstream API fails, throttles and retries requests to ProPublica, and ships with 49 tests covering the cache, the API client, and the endpoints.",
    github: "https://github.com/Siddhanta22/Scout",
    live: null,
    icon: Compass,
    screenshots: ["/scout-2.jpg", "/scout-3.jpg"]
  },
  {
    id: 6,
    title: "Prompt Tracer",
    role: "Personal Project",
    teaser: "Catches API keys, passwords and card numbers in your prompt before it reaches an AI chat.",
    summary: "A Chrome extension that checks what you type into ChatGPT, Claude, Gemini, Grok, DeepSeek, Copilot, Perplexity and Le Chat. It looks for 38 types of credentials and personal data, in prompts and text attachments. It underlines secrets as you type, holds the send when it finds one, and redacts each value to a tag like [OPENAI_KEY_1] so the AI can still follow the message.",
    technologies: ["JavaScript", "Chrome Extension (MV3)", "CSS Custom Highlight API", "Playwright"],
    alsoUsed: ["HTML5", "CSS3", "GitHub Actions"],
    impact: "It started as a prompt scorer. Testing showed the score measured keywords, not quality, and only worked in English, so I rebuilt it as a leak check. Detection runs entirely on-device with no network requests. On a 3,078-case test set it reached 100% precision and recall (no false stops, no planted secrets missed), and it scans a 2 KB prompt in a median 0.1 ms.",
    github: "https://github.com/Siddhanta22/prompt_tracer",
    live: "https://chromewebstore.google.com/detail/oegclgadngcjbockjcbkkbenfelbcjdc",
    liveLabel: "Chrome Web Store",
    icon: Zap,
    screenshots: ["/prompt-tracer-1.jpg", "/prompt-tracer-2.jpg", "/prompt-tracer-3.jpg"]
  },
  {
    id: 2,
    title: "yourAIbrief",
    role: "Personal Project",
    teaser: "A daily AI newspaper, plus a brief emailed at the hour you pick.",
    summary: "Reads about 30 outlets and lab blogs every hour, groups headlines that report the same news, and lays out the day's edition like a newspaper front page: The Big One, the top stories, and a Lightning Round of one-liners. Readers pick who it's written for (Keeping up or Builders), how long it is (Skim, Read or Dive), their topics, and the hour it lands in their own timezone. Sign-in is a six-digit emailed code, no password.",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Claude API", "QStash", "Resend", "Vercel"],
    alsoUsed: ["React", "Tailwind CSS", "LLMs", "Vitest", "GitHub Actions"],
    impact: "Claude's Message Batches API writes each story's \"Why it matters\" line and merges duplicate coverage asynchronously, for about $7–10 a month. An hourly QStash job claims each send before emailing it, so a retry never sends twice, and opens, clicks and thumbs-up/down feedback are tracked per issue to tune the next one.",
    github: "https://github.com/Siddhanta22/yourAIbrief",
    live: "https://www.youraibrief.com",
    icon: Mail,
    screenshots: ["/yourAIbrief-1.jpg", "/yourAIbrief-2.jpg"]
  },
  {
    id: 9,
    title: "Swipeflix",
    role: "Personal Project",
    teaser: "Swipe-based movie discovery with a custom weighted-scoring algorithm.",
    summary: "A swipe-based movie and TV discovery app. Recommendations are driven by a weighted scoring algorithm — genre match, popularity, recency, and format — tuned by a 5-question onboarding quiz and live TMDB API data.",
    technologies: ["React", "Vite", "Tailwind CSS", "TMDB API", "Vercel"],
    alsoUsed: ["JavaScript", "HTML5", "CSS3"],
    impact: "Built custom gesture-driven swipe interactions with hand-rolled CSS transforms (no animation libraries), plus session recaps that surface swipe stats and inferred viewing preferences.",
    github: "https://github.com/Siddhanta22/swipeflix",
    live: "https://swipeflix-alpha.vercel.app",
    icon: Film,
    screenshots: ["/swipeflix-1.jpg", "/swipeflix-2.jpg", "/swipeflix-3.jpg"]
  },
  {
    id: 3,
    title: "AI Transcript",
    role: "Personal Project",
    teaser: "Records or uploads audio, transcribes it, and strips the filler words.",
    summary: "Record audio or upload a file, transcribe it with OpenAI Whisper, then clean the transcript with an LLM that removes filler words. A FastAPI backend serves a lightweight browser front end.",
    technologies: ["Python", "FastAPI", "OpenAI Whisper", "GPT-4o mini", "JavaScript"],
    alsoUsed: ["OpenAI API", "LLMs", "REST APIs", "HTML5", "CSS3"],
    impact: "Both models are configurable; the defaults are whisper-1 for transcription and gpt-4o-mini for cleanup.",
    github: "https://github.com/Siddhanta22/AI_transcript",
    live: "https://www.loom.com/share/da220be0a60640dbbbe3ffa6c4182a31",
    icon: Mic,
  },
];

export const experiences = [
  {
    id: 5,
    company: "Mentor A Promise",
    role: "Backend Developer (Volunteer)",
    location: "Remote",
    dates: "Oct 2026 – Present",
    teaser: "Building Promise Path, a learning platform that brings education and mentorship to children living in NYC shelters.",
    achievements: [
      "Developing REST APIs and database models in Django to support course management, instructor workflows, and role-based access control",
      "Building responsive React and TypeScript components, translating Figma designs into interfaces integrated with the backend services",
      "Contributing to architecture and product discussions, helping shape LMS workflows, feature implementations, and the overall user experience across frontend, backend, and product",
      "Introducing AI-assisted development workflows and coding automation to speed up implementation"
    ],
    technologies: ["Django", "REST APIs", "React", "TypeScript", "Playwright", "Figma", "AI-assisted development"],
    alsoUsed: ["Python"],
    logo: "MAP"
  },
  {
    id: 1,
    company: "Penn State University",
    role: "Research Assistant",
    location: "University Park, PA, USA",
    dates: "Sep 2025 – Dec 2025",
    teaser: "Evaluated RL approaches for a two-LLM code pipeline and proposed PPO with a compiler-and-analysis reward framework.",
    achievements: [
      "Evaluated reinforcement learning (RL) approaches to improve code correction in an existing two-LLM pipeline that generates, verifies, and iteratively corrects code using verification feedback",
      "Proposed Proximal Policy Optimization (PPO) and designed a reward framework using GCC compiler diagnostics, KLEE symbolic execution, and CodeQL static analysis results to guide the learning process"
    ],
    technologies: ["Reinforcement Learning", "PPO", "LLMs", "Python", "GCC", "KLEE", "CodeQL"],
    logo: "PSU"
  },
  {
    id: 2,
    company: "HCLTech",
    role: "GenAI Intern — LLM Systems",
    location: "Redmond, WA, USA",
    dates: "May 2025 – Aug 2025",
    teaser: "Built a RAG-based support system that cut resolution time in half.",
    achievements: [
      "Built a RAG-based support automation pipeline that turns production error logs into remediation recommendations and automated Slack alerts, cutting support resolution time 50%",
      "Indexed internal documentation and historical incidents into FAISS with structured metadata, sharpening the relevance of retrieved recommendations",
      "Orchestrated multi-agent workflows across APIs, file systems, databases, and Confluence using MCP and LangChain to automate knowledge retrieval and routine actions"
    ],
    technologies: ["LLMs", "RAG", "Flask", "FAISS", "MCP", "Python", "LangChain"],
    alsoUsed: ["AI Agents"],
    logo: "HCL"
  },
  {
    id: 3,
    company: "Penn State Advanced Vehicle Team",
    role: "Perception Team Member",
    location: "State College, PA, USA",
    dates: "Feb 2025 – Dec 2025",
    teaser: "Curated and validated perception datasets for a competition-grade autonomous vehicle.",
    achievements: [
      "Curated and labeled perception datasets in Roboflow to support object-detection model training for vehicle and traffic scenarios",
      "Ran ROS2 perception pipelines against recorded rosbag sessions to evaluate detection output and catch dataset issues before training",
      "Worked alongside the perception team to turn raw sensor recordings into training-ready data for a competition-grade autonomous vehicle"
    ],
    technologies: ["Python", "ROS2", "Roboflow", "Computer Vision"],
    logo: "AVT"
  },
  {
    id: 4,
    company: "Elevatoz Loyalty",
    role: "Data Analytics Intern",
    location: "Bengaluru, KA, India",
    dates: "Jun 2024 – Aug 2024",
    teaser: "Cleaned and analyzed structured customer datasets to surface behavioral trends.",
    achievements: [
      "Cleaned, transformed, and analyzed structured customer datasets using SQL and Python (pandas, NumPy)"
    ],
    technologies: ["SQL", "Python", "pandas", "NumPy"],
    logo: "EL"
  }
];
