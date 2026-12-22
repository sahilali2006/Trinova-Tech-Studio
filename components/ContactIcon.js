export default function ContactIcon({ type }) {
  if (type === "phone") return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 1C10 20 4 14 3 6Q2 3 4 3Z" /></svg>
  );
  if (type === "email") return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3" /><path d="m3 7 9 6 9-6" /></svg>
  );
  if (type === "whatsapp") return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 21l1.4-5A9.5 9.5 0 1 1 8 20Z" />
            <path fill="var(--accent)" stroke="none" d="M8 6.8q.8-.3 1.2.5l1 2q.2.5-.3 1l-.7.8q1 2.3 3.9 3.5l.9-1.1q.4-.5.9-.2l2.2 1q.6.3.3 1.2c-.5 1.6-2.1 2-3.8 1.4-3.4-1.2-6.8-4.6-7-7.4q-.1-1.7 1.4-2.7Z" />
          </svg>
  );
  return null;
}
