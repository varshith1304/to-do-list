// Minimal hand-drawn icon set so the project has zero icon-library dependency.
// Every icon takes the same props: size (number) and any extra svg props.

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Svg({ size = 16, children, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...rest}>
      {children}
    </svg>
  );
}

export function Plus(props) {
  return (
    <Svg {...props}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </Svg>
  );
}

export function X(props) {
  return (
    <Svg {...props}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </Svg>
  );
}

export function Search(props) {
  return (
    <Svg {...props}>
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </Svg>
  );
}

export function Circle(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
    </Svg>
  );
}

export function CheckCircle2(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.3 12.3l2.3 2.3 5-5.3" />
    </Svg>
  );
}

export function Clock(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v4.5l3.2 1.8" />
    </Svg>
  );
}

export function Trash2(props) {
  return (
    <Svg {...props}>
      <path d="M4 7h16" />
      <path d="M9 7V4.5h6V7" />
      <path d="M6.5 7l1 12.5h9l1-12.5" />
      <line x1="10" y1="11" x2="10" y2="16.5" />
      <line x1="14" y1="11" x2="14" y2="16.5" />
    </Svg>
  );
}

export function Pencil(props) {
  return (
    <Svg {...props}>
      <path d="M4 17.2V20h2.8L17.4 9.4l-2.8-2.8L4 17.2z" />
      <path d="M13.4 7.2l2-2a1.4 1.4 0 0 1 2 0l.8.8a1.4 1.4 0 0 1 0 2l-2 2" />
    </Svg>
  );
}

export function Flag(props) {
  return (
    <Svg {...props}>
      <path d="M5 3v18" />
      <path d="M5 4h11l-2.3 4L16 12H5" />
    </Svg>
  );
}

export function Calendar(props) {
  return (
    <Svg {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <line x1="3" y1="9.5" x2="21" y2="9.5" />
      <line x1="8" y1="3" x2="8" y2="7" />
      <line x1="16" y1="3" x2="16" y2="7" />
    </Svg>
  );
}

export function AlertTriangle(props) {
  return (
    <Svg {...props}>
      <path d="M12 4 L21.5 20 L2.5 20 Z" />
      <line x1="12" y1="9.5" x2="12" y2="14" />
      <line x1="12" y1="16.8" x2="12" y2="17" />
    </Svg>
  );
}

export function ArrowRight(props) {
  return (
    <Svg {...props}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <path d="M13 6.5l5.5 5.5-5.5 5.5" />
    </Svg>
  );
}

export function Inbox(props) {
  return (
    <Svg {...props}>
      <path d="M3 9h4.2l1.6 3.5h6.4L16.8 9H21" />
      <path d="M3 9v8.5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9" />
      <path d="M21 9l-3-5.5H6L3 9" />
    </Svg>
  );
}

export function ListTodo(props) {
  return (
    <Svg {...props}>
      <rect x="3" y="4.5" width="4" height="4" rx="1" />
      <path d="M9.5 6.5H21" />
      <rect x="3" y="14.5" width="4" height="4" rx="1" />
      <path d="M9.5 16.5H21" />
    </Svg>
  );
}

export function ListChecks(props) {
  return (
    <Svg {...props}>
      <path d="M3.5 6l1.2 1.2L7 4.7" />
      <path d="M9.5 6H21" />
      <path d="M3.5 13l1.2 1.2L7 11.7" />
      <path d="M9.5 13H21" />
      <path d="M3.5 20h17.5" />
    </Svg>
  );
}

export function LayoutDashboard(props) {
  return (
    <Svg {...props}>
      <rect x="3" y="3" width="8" height="8" rx="1.2" />
      <rect x="13" y="3" width="8" height="5" rx="1.2" />
      <rect x="13" y="10" width="8" height="11" rx="1.2" />
      <rect x="3" y="13" width="8" height="8" rx="1.2" />
    </Svg>
  );
}
