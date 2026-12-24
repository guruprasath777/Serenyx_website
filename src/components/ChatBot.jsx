import { useEffect, useRef, useState } from 'react';
import { Eagle } from './Logo.jsx';
import { WhatsAppIcon } from './BrandIcons.jsx';
import { steps, handoff } from '../data/chat.js';
import { prefersReducedMotion } from '../hooks/motion.js';

const first = steps.start({});

/** Guided chat. The conversation itself lives in data/chat.js. */
export default function ChatBot() {
  const [tucked, setTucked] = useState(true);
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState(() => first.say.map((text) => ({ from: 'eagle', text })));
  const [step, setStep] = useState(first);
  const [answers, setAnswers] = useState({});
  const [thinking, setThinking] = useState(false);
  const [winking, setWinking] = useState(false);

  const launcherRef = useRef(null);
  const panelRef = useRef(null);
  const logRef = useRef(null);
  const repliesRef = useRef(null);
  const timers = useRef([]);
  const wasOpen = useRef(false);

  // Stays out of the hero, where it would cover the buttons on a phone.
  useEffect(() => {
    const onScroll = () => setTucked(window.scrollY < window.innerHeight * 0.4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    if (open) panelRef.current.focus();
    else if (wasOpen.current) launcherRef.current.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    logRef.current.scrollTop = logRef.current.scrollHeight;
    // The tapped reply is gone, so hand focus to whatever replaced it.
    if (!thinking && log.length > first.say.length) repliesRef.current?.focus({ preventScroll: true });
  }, [open, log, thinking]);

  function later(fn, ms) {
    timers.current.push(setTimeout(fn, ms));
  }

  function reply(text, next, set) {
    // Going back to the menu starts a fresh enquiry.
    const now = next === 'menu' ? {} : { ...answers, ...set };
    const to = steps[next](now);
    setAnswers(now);
    setLog((l) => [...l, { from: 'visitor', text }]);
    setThinking(true);
    later(
      () => {
        setThinking(false);
        setStep(to);
        setLog((l) => [...l, ...to.say.map((t) => ({ from: 'eagle', text: t }))]);
        setWinking(true);
        later(() => setWinking(false), 260);
      },
      prefersReducedMotion() ? 0 : 550
    );
  }

  function submitNote(e) {
    e.preventDefault();
    const { name, next, skip } = step.input;
    const text = new FormData(e.currentTarget).get(name).trim();
    reply(text || skip, next, text ? { [name]: text } : {});
  }

  const send = step.send && handoff(answers);

  return (
    <>
      <button
        type="button"
        ref={launcherRef}
        className={`chat-launcher${tucked || open ? ' is-tucked' : ''}`}
        aria-expanded={open}
        aria-controls="chat"
        onClick={() => setOpen(true)}
      >
        <span className="chat-badge">
          <Eagle />
        </span>
        Ask us
      </button>

      <section
        id="chat"
        ref={panelRef}
        className={`chat${open ? ' is-open' : ''}`}
        role="dialog"
        aria-label="Chat with Serenyx"
        tabIndex={-1}
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      >
        <header>
          <span className={`chat-badge${winking ? ' is-nodding' : ''}`}>
            <Eagle winking={winking} />
          </span>
          <p>
            <strong>Ask Serenyx</strong>
            <span>Prices, questions and quotes</span>
          </p>
          <button type="button" onClick={() => setOpen(false)}>
            Close
          </button>
        </header>

        <div className="chat-log" ref={logRef} role="log" tabIndex={0} aria-label="Conversation">
          {log.map((m, i) => (
            <p key={i} className={`bubble from-${m.from}`}>
              {m.text}
            </p>
          ))}
          {thinking && (
            <p className="bubble from-eagle dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </p>
          )}
        </div>

        {!thinking && (
          <div className="chat-replies" ref={repliesRef} tabIndex={-1} role="group" aria-label="Your reply">
            {send && (
              <>
                {answers.need && <p className="chat-draft">{send.text}</p>}
                <a className="btn chat-send" href={send.whatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="chat-wa" /> Send on WhatsApp
                </a>
                <a className="chat-option" href={send.email}>
                  Send by email instead
                </a>
              </>
            )}
            {step.input && (
              <form onSubmit={submitNote}>
                <label htmlFor="chat-note">{step.input.label}</label>
                <textarea id="chat-note" name={step.input.name} rows="2" maxLength={600} />
                <button type="submit" className="btn chat-send">
                  Continue
                </button>
                <button
                  type="button"
                  className="chat-option"
                  onClick={() => reply(step.input.skip, step.input.next)}
                >
                  {step.input.skip}
                </button>
              </form>
            )}
            {step.options?.map((o) => (
              <button
                key={o.label}
                type="button"
                className="chat-option"
                onClick={() => reply(o.label, o.next, o.set)}
              >
                {o.label}
              </button>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
