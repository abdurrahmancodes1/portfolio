import React, { useState, useEffect, useRef, useCallback } from "react";

/* ------------------------------------------------------------------
   DATA — pulled directly from Abdur Rahman's resume
------------------------------------------------------------------- */

const PROFILE = {
  name: "Abdur Rahman",
  title: "Full Stack Developer | MERN | AWS",
  phone: "+91 9525178092",
  email: "abdurrahman.codes1@gmail.com",
  linkedin: "linkedin.com/in/abdur1rahman",
  github: "github.com/abdurrahmancodes1",
  leetcode: "leetcode.com/u/Abdur1Rahman",
};

const SUMMARY =
  "Full Stack Developer building secure, cloud-deployed applications with the MERN stack and AWS -- REST API design, authentication systems, Redis-backed sessions, and CI/CD deployment.";

const SKILLS = [
  { label: "Languages", value: "JavaScript (ES6+), Java, HTML, CSS" },
  {
    label: "Backend",
    value:
      "Node.js, Express.js, REST API Design, Authentication, Authorization, Session Management, RBAC, Redis",
  },
  { label: "Databases", value: "MongoDB, SQL" },
  {
    label: "Frontend",
    value: "React.js, Redux Toolkit, RTK Query, React Router, Tailwind CSS",
  },
  {
    label: "Cloud & Deployment",
    value:
      "AWS (EC2, S3, CloudFront), GitHub Actions CI/CD, NGINX, PM2, Linux, HTTPS/SSL",
  },
  { label: "CS Fundamentals", value: "DSA, DBMS, Computer Networks, OOP" },
  { label: "Tools", value: "Git, GitHub, Postman, Vercel, Netlify, Render" },
];

const PROJECTS = [
  {
    name: "StorVault",
    stack: "React.js, Node.js, Express.js, MongoDB, Redis, AWS, Razorpay",
    bullets: [
      "Cloud storage platform: 26 REST APIs for file management, sharing & subscription-based quotas.",
      "Dual auth (Email/OTP + Google OAuth2.0), Redis-backed sessions, HTTP-only cookies, RBAC middleware.",
      "MongoDB transactions for atomic onboarding; AWS S3 + CloudFront pre-signed uploads/signed downloads.",
      "Razorpay recurring subscriptions with webhook signature verification across 4 storage tiers.",
      "CI/CD via GitHub Actions -> EC2 (NGINX + PM2) backend, S3 + CloudFront frontend.",
    ],
  },
  {
    name: "Doctor Consultancy Platform",
    stack: "React.js, Node.js, Express.js, MongoDB, RTK Query",
    bullets: [
      "Full-stack doctor-patient platform with auth, RBAC and appointment scheduling.",
      "JWT auth + RBAC middleware securing APIs across Doctor, Patient, Admin roles.",
      "Appointment APIs with slot availability checks and conflict prevention.",
      "Razorpay payment gateway integration for secure booking payments.",
      "RTK Query for client-side caching and automatic data refetching.",
    ],
  },
];

const EDUCATION = [
  {
    school: "M.I.T Muzaffarpur",
    period: "2022 - 2026",
    detail: "B.Tech, Electrical Engineering -- CGPA: 7.48/10",
  },
  {
    school: "Vanijya Inter College",
    period: "2019 - 2021",
    detail: "Class XII, BSEB -- 79%",
  },
  {
    school: "D.A.V Public School",
    period: "2018 - 2019",
    detail: "Class X, CBSE -- 90.6%",
  },
];

const ACHIEVEMENTS = [
  "Solved 200+ Data Structures & Algorithms problems on LeetCode.",
];

const COMMANDS = [
  "whoami",
  "about",
  "skills",
  "projects",
  "education",
  "achievements",
  "contact",
  "help",
  "clear",
];

/* ------------------------------------------------------------------
   Small presentational helpers
------------------------------------------------------------------- */

function Typewriter({ text, speed = 18, onDone }) {
  const [shown, setShown] = useState("");
  useEffect(() => {
    setShown("");
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        onDone && onDone();
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]); // eslint-disable-line react-hooks/exhaustive-deps
  return <span>{shown}</span>;
}

function Cursor() {
  return <span className="term-cursor">█</span>;
}

function Row({ label, value }) {
  return (
    <div className="grid grid-cols-[140px_1fr] sm:grid-cols-[180px_1fr] gap-x-3 gap-y-1 py-0.5">
      <span className="opacity-70">{label}</span>
      <span>{value}</span>
    </div>
  );
}

/* ------------------------------------------------------------------
   Command output renderers
------------------------------------------------------------------- */

function outputFor(cmd) {
  switch (cmd) {
    case "whoami":
      return (
        <div>
          <div className="text-lg sm:text-xl tracking-wide">{PROFILE.name}</div>
          <div className="opacity-80">{PROFILE.title}</div>
        </div>
      );

    case "about":
      return <p className="max-w-2xl leading-relaxed">{SUMMARY}</p>;

    case "skills":
      return (
        <div className="flex flex-col">
          {SKILLS.map((s) => (
            <Row key={s.label} label={`[${s.label}]`} value={s.value} />
          ))}
        </div>
      );

    case "projects":
      return (
        <div className="flex flex-col gap-5">
          {PROJECTS.map((p) => (
            <div key={p.name} className="border border-white/40 p-3 sm:p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <span className="text-base sm:text-lg">
                  ./{p.name.replace(/\s+/g, "_")}
                </span>
                <span className="opacity-60 text-xs sm:text-sm">{p.stack}</span>
              </div>
              <ul className="list-none flex flex-col gap-1 mt-2">
                {p.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="before:content-['-_'] before:opacity-60"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "education":
      return (
        <div className="flex flex-col gap-3">
          {EDUCATION.map((e) => (
            <div key={e.school}>
              <div className="flex flex-wrap justify-between gap-2">
                <span>{e.school}</span>
                <span className="opacity-60">{e.period}</span>
              </div>
              <div className="opacity-80">{e.detail}</div>
            </div>
          ))}
        </div>
      );

    case "achievements":
      return (
        <ul className="list-none flex flex-col gap-1">
          {ACHIEVEMENTS.map((a, i) => (
            <li key={i} className="before:content-['-_'] before:opacity-60">
              {a}
            </li>
          ))}
        </ul>
      );

    case "contact":
      return (
        <div className="flex flex-col">
          <Row label="email" value={PROFILE.email} />
          <Row label="phone" value={PROFILE.phone} />
          <Row label="linkedin" value={PROFILE.linkedin} />
          <Row label="github" value={PROFILE.github} />
          <Row label="leetcode" value={PROFILE.leetcode} />
        </div>
      );

    case "help":
      return (
        <div className="flex flex-col">
          <div className="opacity-70 mb-1">available commands:</div>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {COMMANDS.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div>
          <span>command not found: {cmd}</span>
          <span className="opacity-60"> -- type "help" to list commands</span>
        </div>
      );
  }
}

/* ------------------------------------------------------------------
   Main component
------------------------------------------------------------------- */

export default function TerminalPortfolio() {
  const [bootDone, setBootDone] = useState(false);
  const [history, setHistory] = useState([]); // {cmd, output}
  const [input, setInput] = useState("");
  const [histIdx, setHistIdx] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  const run = useCallback((raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setHistory([]);
      return;
    }
    setHistory((h) => [...h, { cmd, output: outputFor(cmd) }]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, bootDone]);

  useEffect(() => {
    if (bootDone) {
      // seed with an initial view of who this is
      run("whoami");
    }
  }, [bootDone]); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = (e) => {
    e.preventDefault();
    run(input);
    setHistIdx(null);
    setInput("");
  };

  const cmdOnlyHistory = history.map((h) => h.cmd);

  const onKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdOnlyHistory.length === 0) return;
      const nextIdx =
        histIdx === null ? cmdOnlyHistory.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(nextIdx);
      setInput(cmdOnlyHistory[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx === null) return;
      const nextIdx = histIdx + 1;
      if (nextIdx >= cmdOnlyHistory.length) {
        setHistIdx(null);
        setInput("");
      } else {
        setHistIdx(nextIdx);
        setInput(cmdOnlyHistory[nextIdx]);
      }
    }
  };

  return (
    <div
      className="min-h-screen w-full bg-black text-white font-mono flex items-start sm:items-center justify-center p-3 sm:p-8"
      onClick={() => inputRef.current && inputRef.current.focus()}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        .font-mono { font-family: 'IBM Plex Mono', ui-monospace, monospace; }
        .term-cursor {
          display: inline-block;
          animation: blink 1s steps(1) infinite;
        }
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .scanline-frame {
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.5), 0 0 0 1px rgba(255,255,255,0.15);
        }
        .term-scroll::-webkit-scrollbar { width: 8px; }
        .term-scroll::-webkit-scrollbar-track { background: transparent; }
        .term-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.35); }
        @media (prefers-reduced-motion: reduce) {
          .term-cursor { animation: none; opacity: 1; }
        }
      `}</style>

      <div className="w-full max-w-3xl border border-white scanline-frame">
        {/* title bar */}
        <div className="flex items-center justify-between border-b border-white px-3 sm:px-4 py-2 text-xs sm:text-sm">
          <span className="tracking-widest opacity-80">
            ABDUR@PORTFOLIO — 80x24
          </span>
          <span className="flex gap-2 opacity-70">
            <span className="border border-white w-3 h-3 inline-block" />
            <span className="border border-white w-3 h-3 inline-block" />
            <span className="border border-white w-3 h-3 inline-block" />
          </span>
        </div>

        {/* body */}
        <div
          ref={scrollRef}
          className="term-scroll h-[70vh] sm:h-[560px] overflow-y-auto px-3 sm:px-5 py-4 text-sm sm:text-[15px] leading-relaxed"
        >
          {/* boot banner */}
          <div className="mb-4">
            <div className="opacity-80">
              abdur@portfolio:~${" "}
              {!bootDone && (
                <Typewriter
                  text="./init_portfolio.sh"
                  speed={35}
                  onDone={() => setBootDone(true)}
                />
              )}
              {bootDone && "./init_portfolio.sh"}
            </div>
            {bootDone && (
              <div className="mt-1 opacity-60">
                loading profile... done.
                <br />
                type "help" to see available commands.
              </div>
            )}
          </div>

          {/* command history */}
          {history.map((h, i) => (
            <div key={i} className="mb-4">
              <div className="opacity-80">
                <span>abdur@portfolio:~$</span> <span>{h.cmd}</span>
              </div>
              <div className="mt-1">{h.output}</div>
            </div>
          ))}

          {/* live input line */}
          {bootDone && (
            <form onSubmit={submit} className="flex items-center gap-2">
              <span className="opacity-80 whitespace-nowrap">
                abdur@portfolio:~$
              </span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                autoFocus
                spellCheck={false}
                autoComplete="off"
                className="flex-1 bg-transparent border-none outline-none text-white caret-transparent"
              />
              {document.activeElement !== inputRef.current && <Cursor />}
            </form>
          )}
        </div>

        {/* quick command bar */}
        <div className="border-t border-white px-3 sm:px-4 py-2 flex flex-wrap gap-2 text-[11px] sm:text-xs">
          {COMMANDS.filter((c) => c !== "clear").map((c) => (
            <button
              key={c}
              onClick={() => run(c)}
              className="border border-white/50 px-2 py-1 hover:bg-white hover:text-black transition-colors"
            >
              {c}
            </button>
          ))}
          <button
            onClick={() => setHistory([])}
            className="border border-white/50 px-2 py-1 hover:bg-white hover:text-black transition-colors ml-auto"
          >
            clear
          </button>
        </div>
      </div>
    </div>
  );
}
