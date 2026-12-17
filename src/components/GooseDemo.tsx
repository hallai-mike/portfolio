import { useEffect, useRef, useState, type ReactNode } from "react";
import "./GooseDemo.css";

import GooseMascot, { GooseHead } from "./Goose";
function Mark() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill="#ffdb63" />
      <g transform="translate(3 7) scale(.94)">
        <GooseHead />
      </g>
    </svg>
  );
}

function Pizza() {
  return (
    <svg
      className="gg-pizza"
      viewBox="0 0 150 150"
      aria-hidden="true"
      stroke="#221b21"
      strokeWidth="3.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path
        d="M18 42L65 129Q69 138 74 128L90 100V111Q96 121 100 110L101 83 130 36Q75 3 18 42Z"
        fill="#ffda54"
      />
      <path d="M20 52Q74 13 128 45L134 34Q76 -4 15 40Z" fill="#eb843e" />
      <path
        d="M12 32Q68 -9 137 24C149 31 140 47 129 41Q73 15 22 49C11 57 1 41 12 32Z"
        fill="#ffa650"
      />
      <g fill="#ff5437">
        <circle cx="54" cy="60" r="12" />
        <circle cx="97" cy="52" r="11" />
        <circle cx="73" cy="89" r="10" />
      </g>
      <path
        d="M26 33l9-5m26-8 9-2m39 5 6 2M75 48l-3 6m15 16 5 2m-28 35 3 4"
        fill="none"
        strokeWidth="2.5"
      />
    </svg>
  );
}

const people = ["Maya", "Leo", "Nina", "Goose"];
function Avatar({ person }: { person: number }) {
  return (
    <span className={`gg-avatar gg-person-${person}`} aria-hidden="true">
      {person === 3 ? (
        <Mark />
      ) : (
        <svg viewBox="0 0 44 44" fill="#241c20">
          {person === 0 && <path d="M2 40Q8 28 6 18C4 1 34 -5 36 16L44 41Z" />}
          <path
            fill={["#f4ad74", "#ad6544", "#ffc596"][person]}
            d="M16 28h12v14H16zM10 19C10 1 35 2 35 20V23C34 40 10 36 10 19"
          />
          <path
            d={
              [
                "M9 26Q1 6 20 3Q35 1 36 18Q26 17 22 10L9 26",
                "M9 23Q1 20 6 14Q1 7 10 7Q13 0 20 4Q25 -1 30 5Q39 3 37 12Q42 20 34 20L31 14Q20 19 13 15Z",
                "M7 29Q1 9 16 5Q26 -1 34 9Q40 16 36 30L32 25V16H17L16 11L14 17L11 17L12 30Z",
              ][person]
            }
          />
          <ellipse cx="19" cy="21" rx="1.3" ry="2" />
          <ellipse cx="29" cy="21" rx="1.3" ry="2" />
          <path
            d="M21 27q3 3 6-1"
            stroke="#241c20"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            fill={["#f45033", "#344bcb", "#318663"][person]}
            d="M3 44Q4 36 16 34Q22 41 28 34Q39 35 42 44Z"
          />
        </svg>
      )}
    </span>
  );
}

const planLink = "goose.io/5K9n";
const modes = ["Passive", "Helpful", "Aggressive"] as const;
type GooseMode = (typeof modes)[number];
type Message = [
  person: number,
  text: string,
  link?: "plan" | "confirmed",
  elapsed?: string,
];
type Script = {
  description: string;
  reminder: string;
  scenes: { title: string; messages: Message[] }[];
};
const opening: Message[] = [
  [0, "We should do pizza this weekend 🍕"],
  [1, "Yes!! Feels like it’s been forever"],
  [2, "I’m so down"],
];
const availability: Message[] = [
  [0, "Either night works for me!"],
  [2, "Working Friday. Sat is good"],
];
const scripts: Record<GooseMode, Script> = {
  Passive: {
    description: "Waits to be asked. Confirms when everyone replies.",
    reminder: "Never",
    scenes: [
      {
        title: "Wait to be asked",
        messages: [
          ...opening,
          [
            1,
            "Hey Goose, help us find a night for pizza?",
            undefined,
            "2 hours later",
          ],
        ],
      },
      {
        title: "Keep track",
        messages: [
          [
            3,
            "Sure! Friday or Saturday at 7? Reply here or respond here:",
            "plan",
          ],
          ...availability,
          [1, "Goose, what’s looking best?", undefined, "The next morning"],
        ],
      },
      {
        title: "Answer Leo",
        messages: [
          [3, "Saturday works for Maya and Nina. Just waiting on you, Leo."],
          [1, "I’m in for Saturday. Sal’s at 7?"],
          [0, "Count me in!"],
        ],
      },
      {
        title: "Lock it in",
        messages: [
          [2, "I’m in too!"],
          [
            3,
            "Confirmed! 🍕\nSaturday, April 17 at 7 PM\nSal’s Pizzeria · 3 attending\nAdd to calendar:",
            "confirmed",
          ],
          [0, "Can’t wait!"],
        ],
      },
    ],
  },
  Helpful: {
    description: "Spots a plan, finds a time and gently follows up.",
    reminder: "After 24 hours · up to 2 times",
    scenes: [
      {
        title: "Spot a plan",
        messages: [
          ...opening,
          [
            3,
            "How’s Friday or Saturday at 7? Reply here or respond here:",
            "plan",
          ],
        ],
      },
      {
        title: "Find a time",
        messages: [
          ...availability,
          [
            3,
            "Saturday’s looking good! Leo, would 7 work for you?",
            "plan",
            "The next morning",
          ],
          [1, "Yep! Let’s do Sal’s"],
        ],
      },
      {
        title: "Count everyone in",
        messages: [
          [2, "Love that place. I’m in!"],
          [0, "Sal’s at 7?"],
          [1, "Yep!"],
          [0, "See you there!"],
        ],
      },
      {
        title: "Confirm the plan",
        messages: [
          [
            3,
            "It’s on! 🍕\nSaturday, April 17 at 7 PM\nSal’s Pizzeria · All 3 going\nI’ll remind everyone Saturday afternoon.\nAdd to calendar:",
            "confirmed",
          ],
          [0, "Love not having to organize this 😂"],
          [2, "I call dibs on the corner slice"],
        ],
      },
    ],
  },
  Aggressive: {
    description: "Takes charge. Chases replies. Occasionally honks.",
    reminder: "Every 4 hours · up to 4 times",
    scenes: [
      {
        title: "Take charge",
        messages: [
          ...opening,
          [
            3,
            "Nobody leave this chat. We’re picking a night.\nFriday or Saturday at 7?",
            "plan",
          ],
        ],
      },
      {
        title: "Narrow it down",
        messages: [
          [0, "Lmao"],
          ...availability,
          [3, "Friday’s out. Saturday it is.\nLeo?", "plan"],
        ],
      },
      {
        title: "Apply pressure",
        messages: [
          [
            3,
            "Leo. My friend. My pal.\nSaturday at 7. Yes or no?",
            "plan",
            "4 hours later",
          ],
          [1, "Probably yeah"],
          [3, "I’m afraid “probably” isn’t a day of the week."],
          [0, "💀💀💀"],
        ],
      },
      {
        title: "Get a yes",
        messages: [
          [1, "YES Saturday at 7 😂"],
          [1, "Let’s do Sal’s"],
          [2, "I’m in!"],
          [0, "Me too 🙋"],
        ],
      },
      {
        title: "Declare victory",
        messages: [
          [
            3,
            "HONK. 🪿\nWe have achieved dinner.\n🍕 Sal’s Pizzeria\n📅 Saturday, April 17 at 7 PM\n👥 All three of you\nAdd it to your calendar. I believe in you.",
            "confirmed",
          ],
          [0, "This is the fastest we’ve ever made plans"],
          [3, "You’re welcome."],
        ],
      },
    ],
  },
};

type ModeProps = { mood: GooseMode; onMode: (mood: GooseMode) => void };

function ModeToggle({ mood, onMode }: ModeProps) {
  return (
    <div className="gg-mode">
      <strong>Goose Mode</strong>
      <span aria-live="polite">{scripts[mood].description}</span>
      <div className="gg-toggle" role="group" aria-label="Goose Mode">
        {modes.map((name) => (
          <button
            key={name}
            aria-pressed={mood === name}
            onClick={() => onMode(name)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

function Conversation({
  mood,
  onPlan,
}: {
  mood: GooseMode;
  onPlan: (confirmed: boolean) => void;
}) {
  const messages = scripts[mood].scenes.flatMap(({ title, messages }) =>
    messages.map((message) => ({ title, message })),
  );
  const thread = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(4);
  const [playing, setPlaying] = useState(false);
  const finished = count === messages.length;
  const latest = messages[count - 1];
  const delay =
    count === 4 ? 4400 : Math.max(1450, latest.message[1].length * 43 + 650);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setCount(messages.length);
    else if (thread.current) {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          observer.disconnect();
        }
      });
      observer.observe(thread.current);
      return () => observer.disconnect();
    }
  }, [messages.length]);
  useEffect(() => {
    if (!playing) return;
    const chat = thread.current;
    if (chat) chat.scrollTo?.({ top: chat.scrollHeight, behavior: "smooth" });
    if (finished) return;
    const timer = window.setTimeout(
      () => setCount((current) => current + 1),
      delay,
    );
    return () => window.clearTimeout(timer);
  }, [playing, count, finished, delay]);

  function replay() {
    setCount(1);
    setPlaying(true);
  }

  return (
    <>
      <div className="gg-chat">
        <div className="gg-chat-head">
          <div className="gg-faces">
            {people.slice(0, 3).map((name, index) => (
              <Avatar key={name} person={index} />
            ))}
          </div>
          <div>
            Pizza people <small>3 friends + Goose</small>
          </div>
        </div>
        <div
          className="gg-thread"
          ref={thread}
          tabIndex={0}
          role="region"
          aria-label="Conversation history"
          onWheel={(event) => {
            if (event.deltaY < 0) setPlaying(false);
          }}
          onTouchMove={() => setPlaying(false)}
          onKeyDown={(event) => {
            if (["ArrowUp", "PageUp", "Home"].includes(event.key))
              setPlaying(false);
          }}
        >
          {messages
            .slice(0, count)
            .map(({ message: [person, message, link, elapsed] }, index) => (
              <div key={index} className={person === 3 ? "gg-agent" : ""}>
                {elapsed && <span className="gg-elapsed">{elapsed}</span>}
                <Avatar person={person} />
                <div>
                  <b>{people[person]}</b>
                  <p>
                    {message}
                    {link && (
                      <a
                        href="#dashboard"
                        onFocus={() => setPlaying(false)}
                        onClick={() => onPlan(link === "confirmed")}
                      >
                        {planLink}
                      </a>
                    )}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
      <GooseMascot mood={mood} />
      <Pizza />
      <div className="gg-controls">
        <button
          type="button"
          aria-label={
            finished
              ? "Replay conversation"
              : playing
                ? "Pause conversation"
                : "Play conversation"
          }
          onClick={finished ? replay : () => setPlaying(!playing)}
        >
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path
              d={
                finished
                  ? "M1 1v6h6L4.5 4.5A5 5 0 1 1 3 9H1a7 7 0 1 0 2-6Z"
                  : playing
                    ? "M3 2h4v12H3zM9 2h4v12H9z"
                    : "M3 1l12 7L3 15z"
              }
            />
          </svg>
        </button>
        <span>{finished ? "Replay chat" : latest.title}</span>
        <progress
          aria-label="Conversation progress"
          value={count}
          max={messages.length}
        />
        {!finished && (
          <button
            className="gg-skip"
            onClick={() => {
              setPlaying(true);
              setCount(messages.length);
            }}
          >
            Skip to end
          </button>
        )}
      </div>
    </>
  );
}

function CalendarOptions({ attendees }: { attendees: number[] }) {
  const title = "Pizza at Sal’s";
  const location = "Sal’s Pizzeria";
  const start = "20270417T230000Z";
  const end = "20270418T010000Z";
  const dashboard = new URL(
    "/projects/group-goose#dashboard",
    window.location.origin,
  ).href;
  const google = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    location,
    dates: `${start}/${end}`,
    stz: "America/New_York",
    etz: "America/New_York",
    details: `Group Goose demo: ${dashboard}`,
  });
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Data Springs//Group Goose Demo//EN",
    "BEGIN:VEVENT",
    "UID:5K9n@dataspringsapps.com",
    "DTSTAMP:20261212T120000Z",
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${title}`,
    `LOCATION:${location}`,
    "DESCRIPTION:Group Goose demo",
    `URL:${dashboard}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");

  return (
    <div className="gg-calendar">
      <small>✓ CONFIRMED · {attendees.length} GOING</small>
      <h3>Saturday, April 17, 2027</h3>
      <div>7–9 PM Eastern · Sal’s Pizzeria</div>
      <div className="gg-faces">
        {attendees.map((index) => (
          <Avatar key={index} person={index} />
        ))}{" "}
        {attendees.map((index) => people[index]).join(", ")}
      </div>
      <h3>Add to calendar</h3>
      <a
        href={`https://calendar.google.com/calendar/render?${google}`}
        target="_blank"
        rel="noreferrer"
      >
        Google Calendar <span>↗</span>
      </a>
      <a
        href={`data:text/calendar;charset=utf-8,${encodeURIComponent(calendar)}`}
        download="pizza-at-sals.ics"
      >
        Apple Calendar or Outlook <span>↓ .ics</span>
      </a>
      <div>
        Save a copy of this demo event. Changes won’t sync automatically.
      </div>
    </div>
  );
}

const chatExamples = [
  {
    name: "Pizza people",
    icon: "🍕",
    suggestion: "Pizza this weekend? Tell me what nights work for you.",
  },
  {
    name: "Sunday hikers",
    icon: "🥾",
    suggestion: "Anyone up for a hike next Sunday? I can help find a time.",
  },
  {
    name: "College crew",
    icon: "☕",
    suggestion: "It’s been a while! Who’s up for coffee next weekend?",
  },
] as const;

type ChatName = (typeof chatExamples)[number]["name"];
type ChatStatus = "Planning" | "Confirmed" | "Idle";

function PhonePreview({
  id,
  label,
  address,
  admin,
  children,
}: {
  id: string;
  label: string;
  address: string;
  admin: boolean;
  children: ReactNode;
}) {
  const person = admin ? 1 : 0;
  return (
    <div id={id} className="gg-preview">
      <div className="phone-frame gg-phone">
        <div className="gg-status" aria-hidden="true">
          9:41
          <svg width="58" height="14" viewBox="0 0 58 14" fill="currentColor">
            <path d="M0 9h3v4H0zm5-2h3v6H5zm5-3h3v9h-3zm5-3h3v12h-3zM21 5q8-8 16 0l-2 2q-6-6-12 0zm3 3q5-5 10 0l-2 2q-3-3-6 0zm3 3q2-2 4 0l-2 2z" />
            <rect
              x="40"
              y="2"
              width="16"
              height="10"
              rx="3"
              fill="none"
              stroke="currentColor"
            />
            <rect x="42" y="4" width="12" height="6" rx="1" />
            <path d="M57 5h1v4h-1z" />
          </svg>
        </div>
        <div
          className="gg-screen"
          tabIndex={0}
          role="region"
          aria-label={label}
        >
          <div className="gg-appbar">
            <Mark />
            Group Goose{" "}
            <span>
              {people[person]} · {admin ? "Admin" : "Guest"}
            </span>
            <Avatar person={person} />
          </div>
          {children}
        </div>
        <div className="gg-browser">
          <span>{address}</span>
        </div>
      </div>
    </div>
  );
}

function ChatOverview({ pizzaStatus }: { pizzaStatus: ChatStatus }) {
  const [meetups, setMeetups] = useState<Partial<Record<ChatName, string>>>({});
  const [preview, setPreview] = useState<ChatName | null>(null);
  const chats = [
    { ...chatExamples[0], status: pizzaStatus, detail: "Pizza at Sal’s" },
    { ...chatExamples[1], status: "Confirmed", detail: "Sunday hike · 9 AM" },
    { ...chatExamples[2], status: "Idle", detail: "No active plan" },
  ] as const;

  return (
    <PhonePreview
      id="all-chats"
      label="Leo’s chat dashboard"
      address="goose.io/chats"
      admin
    >
      <h3 className="gg-overview-title">All chats</h3>
      <ul className="gg-chats">
        {chats.map(({ name, icon, status, detail, suggestion }) => {
          const interval = meetups[name] ?? "";
          return (
            <li key={name}>
              <details className="gg-chat-card">
                <summary>
                  <span className="gg-chat-icon" aria-hidden="true">
                    {icon}
                  </span>
                  <span>
                    <strong>{name}</strong>
                    <span className="gg-chat-detail">{detail}</span>
                  </span>
                  <span className="gg-chat-status" data-status={status}>
                    {status}
                  </span>
                </summary>
                <div className="gg-chat-settings">
                  <label>
                    Meetup suggestions
                    <select
                      value={interval}
                      onChange={(event) => {
                        setMeetups({ ...meetups, [name]: event.target.value });
                        setPreview(null);
                      }}
                    >
                      <option value="">Off</option>
                      <option value="weekly">Every week</option>
                      <option value="fortnightly">Every 2 weeks</option>
                      <option value="monthly">Every month</option>
                    </select>
                  </label>
                  <p>
                    Goose can suggest getting together even when the chat is
                    quiet.
                  </p>
                  {interval && (
                    <>
                      <button onClick={() => setPreview(name)}>
                        Preview suggestion
                      </button>
                      {preview === name && (
                        <div className="gg-result" role="status">
                          <Mark />
                          {suggestion}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </details>
            </li>
          );
        })}
      </ul>
    </PhonePreview>
  );
}

function Plan({
  admin = false,
  days,
  replies,
  attendees,
  confirmed,
  update,
  onAvailability,
  onReply,
  mood,
  onMode,
  reminder,
  setReminder,
}: ModeProps & {
  admin?: boolean;
  days: boolean[][];
  replies: string[];
  attendees: number[];
  confirmed: boolean;
  update: string;
  onAvailability: (person: number, day: number) => void;
  onReply: (person: number, answer: string) => void;
  reminder: string;
  setReminder: (value: string) => void;
}) {
  const person = admin ? 1 : 0;
  const respond = (answer: string) => onReply(person, answer);

  return (
    <PhonePreview
      id={admin ? "admin-event" : "dashboard"}
      label={admin ? "Pizza night admin view" : "Pizza night guest view"}
      address={planLink}
      admin={admin}
    >
      {admin && (
        <a className="gg-all-chats" href="#all-chats">
          All chats ↗
        </a>
      )}
      <div className="gg-event">
        <small>PIZZA PEOPLE</small>
        <h3>Pizza at Sal’s</h3>
        <div>Sal’s Pizzeria · 7:00 PM</div>
        <Pizza />
      </div>
      {confirmed ? (
        <>
          <CalendarOptions attendees={attendees} />
          {admin && (
            <button className="gg-reopen" onClick={() => respond("")}>
              Reopen planning demo
            </button>
          )}
        </>
      ) : (
        <>
          {admin && (
            <details className="gg-admin">
              <summary>Admin controls · {mood}</summary>
              <ModeToggle mood={mood} onMode={onMode} />
              <label>
                Remind nonresponders
                <select
                  value={reminder}
                  onChange={(event) => setReminder(event.target.value)}
                >
                  {[
                    "Never",
                    "Once",
                    "Daily",
                    scripts.Helpful.reminder,
                    scripts.Aggressive.reminder,
                  ].map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <div role="status">
                {reminder === "Never"
                  ? "No reminders."
                  : "Follow-up: " + reminder.toLowerCase() + "."}
              </div>
            </details>
          )}
          <fieldset>
            <legend>When are you free?</legend>
            {["Friday, Apr 16", "Saturday, Apr 17"].map((day, index) => {
              const available = days.map((choices) => choices[index]);
              return (
                <label key={day} className="gg-day">
                  <input
                    type="checkbox"
                    checked={available[person]}
                    onChange={() => onAvailability(person, index)}
                  />
                  <span>
                    {day}
                    <span>{available.filter(Boolean).length} of 3 free</span>
                  </span>
                  <span className="gg-faces">
                    {available.map(
                      (free, person) =>
                        free && <Avatar key={person} person={person} />,
                    )}
                  </span>
                </label>
              );
            })}
          </fieldset>
          <div className="gg-result" role="status">
            <Mark />
            <span key={update}>{update}</span>
          </div>
          <fieldset>
            <legend>Your RSVP · Saturday</legend>
            <div className="gg-options">
              {["Going", "Maybe", "Pass"].map((answer) => (
                <button
                  key={answer}
                  disabled={answer === "Going" && !days[person][1]}
                  aria-pressed={answer === replies[person]}
                  onClick={() => respond(answer)}
                >
                  {answer}
                </button>
              ))}
            </div>
          </fieldset>
        </>
      )}
    </PhonePreview>
  );
}

export default function GooseDemo() {
  const [showFinalScene, setShowFinalScene] = useState(false);
  const [days, setDays] = useState([
    [true, true],
    [false, true],
    [false, true],
  ]);
  const [editedReplies, setReplies] = useState<string[] | null>(null);
  const [mood, setMood] = useState<GooseMode>("Helpful");
  const [reminder, setReminder] = useState(scripts.Helpful.reminder);
  const replies = editedReplies ?? [
    "Going",
    showFinalScene ? "Going" : "",
    "Going",
  ];
  const attendees = replies.flatMap((reply, index) =>
    reply === "Going" ? [index] : [],
  );
  const pending = replies.flatMap((reply, index) =>
    reply === "Going" || reply === "Pass" ? [] : [people[index]],
  );
  const saturdayWorks = days.every(
    (choices, index) => choices[1] || replies[index] === "Pass",
  );
  const confirmed =
    saturdayWorks && pending.length === 0 && attendees.length > 0;
  const update = replies.every((reply) => reply === "Pass")
    ? "Everyone passed. Choose another night."
    : !saturdayWorks
      ? "No time fits everyone yet. Choose Pass to sit this one out."
      : mood === "Aggressive"
        ? `${pending.join(" and ")}, the pizza wants an answer. In or out?`
        : `Waiting on ${pending.join(" and ")}. I’ll confirm once everyone chooses Going or Pass.`;

  function respond(person: number, answer: string) {
    setReplies((current) =>
      (current ?? replies).map((reply, index) =>
        index === person ? answer : reply,
      ),
    );
  }

  function toggleAvailability(person: number, day: number) {
    setDays((current) =>
      current.map((choices, participant) =>
        participant === person
          ? choices.map((checked, position) =>
              position === day ? !checked : checked,
            )
          : choices,
      ),
    );
    if (day === 1) respond(person, "");
  }

  function changeMode(next: GooseMode) {
    if (next === mood) return;
    setMood(next);
    setReminder(scripts[next].reminder);
  }
  const planProps = {
    days,
    replies,
    attendees,
    confirmed,
    update,
    onAvailability: toggleAvailability,
    onReply: respond,
    mood,
    onMode: changeMode,
    reminder,
    setReminder,
  };
  return (
    <section
      className="groupgoose"
      aria-label="Interactive Group Goose concept"
    >
      <div className="gg-wrap gg-hero">
        <div className="gg-intro">
          <small>Interactive concept</small>
          <h2>Pizza night, anyone?</h2>
          <p>
            Try planning dinner with Maya, Leo and Nina. Switch Goose Mode to
            see how the same group text plays out with a different kind of host.
          </p>
          <a className="gg-demo-link" href="#dashboard">
            Try the guest view ↓
          </a>
          <br />
          <a className="gg-demo-link" href="#admin-dashboard">
            Explore the admin dashboard ↓
          </a>
        </div>
        <section
          id="conversation"
          className="gg-stage"
          aria-label="Pizza night group text demo"
        >
          <ModeToggle mood={mood} onMode={changeMode} />
          <Conversation key={mood} mood={mood} onPlan={setShowFinalScene} />
        </section>
      </div>
      <section id="how" className="gg-band" aria-labelledby="gg-how-title">
        <div className="gg-wrap gg-grid">
          <div>
            <h2 id="gg-how-title">How it works</h2>
            <ul className="gg-features">
              <li>
                <h3>Plan in the group chat</h3>
                <p>
                  Goose suggests times and reads replies like “working Friday”
                  to find a time that works.
                </p>
              </li>
              <li>
                <h3>Share one link with everyone</h3>
                <p>
                  Guests can mark availability, RSVP, and see the details
                  without an account. Text replies update the same plan.
                </p>
              </li>
              <li>
                <h3>Confirm and add to calendar</h3>
                <p>
                  Goose confirms once everyone says they’re going or passes.
                  Guests can save the event without sharing an email address.
                </p>
              </li>
              <li>
                <h3>Set the pace</h3>
                <p>
                  Hosts choose Goose Mode and reminder timing. Anyone can text
                  “Goose, stop” to end monitoring and coordination.
                </p>
              </li>
            </ul>
            <a className="gg-demo-link" href="#dashboard">
              Try the guest view <span aria-hidden="true">↓</span>
            </a>
          </div>
          <Plan {...planProps} />
        </div>
      </section>
      <section
        id="admin-dashboard"
        className="gg-wrap gg-grid gg-admin-section"
        aria-labelledby="gg-admin-title"
      >
        <div className="gg-admin-intro">
          <h2 id="gg-admin-title">Admin dashboard</h2>
          <p>
            See every group chat Goose is in and which plans are still coming
            together, already confirmed, or quiet.
          </p>
          <p>
            Open a chat to choose how often Goose should suggest a meetup, even
            when the conversation is quiet. Suggestions are off by default in
            every chat.
          </p>
        </div>
        <ChatOverview pizzaStatus={confirmed ? "Confirmed" : "Planning"} />
        <Plan {...planProps} admin />
      </section>
    </section>
  );
}
