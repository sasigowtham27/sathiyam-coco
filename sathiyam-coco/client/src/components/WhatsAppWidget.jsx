import { useEffect, useRef, useState } from "react";
import { SITE, WA_QUICK, waLink } from "../data/site.js";
import { Icon, WhatsAppGlyph } from "./Icons.jsx";

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [hint, setHint] = useState(true);
  const inputRef = useRef(null);

  // Nudge bubble after a few seconds, once
  useEffect(() => {
    const t = setTimeout(() => setHint(false), 9000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const send = (msg) => {
    const message = (msg ?? text).trim() || "Hi Sathiyam Coco Products, I'd like to know more about your products.";
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setText("");
  };

  return (
    <div className="wa">
      {open && (
        <section className="wa__panel" role="dialog" aria-label="Chat with Sathiyam Coco Products on WhatsApp">
          <header className="wa__head">
            <span className="wa__avatar">SC</span>
            <div>
              <strong>{SITE.name}</strong>
              <small><i /> Typically replies within a few hours</small>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><Icon name="close" size={20} /></button>
          </header>

          <div className="wa__body">
            <div className="wa__bubble">
              Vanakkam! <span aria-hidden="true">👋</span> Welcome to {SITE.name}. Which product can we help you with today?
            </div>
            <div className="wa__chips">
              {WA_QUICK.map((q) => (
                <button key={q} onClick={() => send(`Hi, I'm interested in ${q}. Please share price and details.`)}>
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form className="wa__form" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your message..."
              aria-label="Your message"
              maxLength={500}
            />
            <button type="submit" aria-label="Send on WhatsApp"><Icon name="send" size={20} /></button>
          </form>
          <p className="wa__note">Opens WhatsApp with your message ready to send.</p>
        </section>
      )}

      {!open && hint && <div className="wa__hint">Need help? Chat with us</div>}

      <button className="wa__fab" onClick={() => { setOpen((o) => !o); setHint(false); }} aria-expanded={open} aria-label={open ? "Close WhatsApp chat" : "Chat on WhatsApp"}>
        {open ? <Icon name="close" size={26} /> : <WhatsAppGlyph size={30} />}
      </button>
    </div>
  );
}
