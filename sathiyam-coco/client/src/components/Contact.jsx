import { useState } from "react";
import { SITE, waLink } from "../data/site.js";
import { seedProducts } from "../data/products.js";
import Reveal from "./Reveal.jsx";
import { Icon, WhatsAppGlyph } from "./Icons.jsx";

const empty = { name: "", phone: "", email: "", product: "", quantity: "", message: "", website: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errors, setErrors] = useState({});
  const [serverMsg, setServerMsg] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name";
    if (!/^[+\d][\d\s\-()]{6,}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    return e;
  };

  const waMessage = () =>
    [
      "Hi Sathiyam Coco Products, I'd like a quote.",
      form.name && `Name: ${form.name}`,
      form.product && `Product: ${form.product}`,
      form.quantity && `Quantity: ${form.quantity}`,
      form.message && `Note: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    setServerMsg("");
    try {
      const res = await fetch(`${SITE.apiBase}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Request failed");
      }
      setStatus("sent");
      setForm(empty);
    } catch (err) {
      setServerMsg(err.message === "Failed to fetch" ? "We couldn't reach the server." : err.message);
      setStatus("error");
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="container contact__grid">
        <Reveal className="contact__info">
          <p className="eyebrow">Get in touch</p>
          <h2>Tell us what you need</h2>
          <p className="lead">Share the product, quantity and destination and we'll come back with pricing and packing options.</p>
          <ul className="contact__list">
            <li><Icon name="phone" size={20} /> <a href={`tel:+${SITE.whatsapp}`}>{SITE.phoneDisplay}</a></li>
            <li><Icon name="mail" size={20} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><Icon name="pin" size={20} /> {SITE.location}</li>
          </ul>
          <a className="btn btn--wa" href={waLink("Hi Sathiyam Coco Products, I'd like to talk about an order.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppGlyph size={20} /> Message us on WhatsApp
          </a>
        </Reveal>

        <Reveal delay={120}>
          <form className="form" onSubmit={onSubmit} noValidate>
            {status === "sent" ? (
              <div className="form__done" role="status">
                <span className="form__tick"><Icon name="check" size={28} /></span>
                <h3>Thank you, we've got your inquiry</h3>
                <p>Our team will contact you shortly. For a faster reply, message us on WhatsApp.</p>
                <button type="button" className="btn btn--ghost" onClick={() => setStatus("idle")}>Send another</button>
              </div>
            ) : (
              <>
                <div className="form__row">
                  <label>
                    Name *
                    <input value={form.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errors.name} />
                    {errors.name && <span className="err">{errors.name}</span>}
                  </label>
                  <label>
                    Phone *
                    <input value={form.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" aria-invalid={!!errors.phone} />
                    {errors.phone && <span className="err">{errors.phone}</span>}
                  </label>
                </div>
                <div className="form__row">
                  <label>
                    Email
                    <input value={form.email} onChange={set("email")} type="email" autoComplete="email" aria-invalid={!!errors.email} />
                    {errors.email && <span className="err">{errors.email}</span>}
                  </label>
                  <label>
                    Product
                    <select value={form.product} onChange={set("product")}>
                      <option value="">Select a product</option>
                      {seedProducts.map((p) => (
                        <option key={p.slug} value={p.name}>{p.name}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label>
                  Quantity / destination
                  <input value={form.quantity} onChange={set("quantity")} placeholder="e.g. 20 ft container, to Dubai" />
                </label>
                <label>
                  Message
                  <textarea rows="4" value={form.message} onChange={set("message")} />
                </label>
                {/* honeypot */}
                <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={form.website} onChange={set("website")} name="website" />

                {status === "error" && (
                  <p className="err err--box" role="alert">
                    {serverMsg || "Something went wrong."} You can still reach us on WhatsApp below.
                  </p>
                )}

                <div className="form__actions">
                  <button className="btn btn--primary" disabled={status === "sending"}>
                    {status === "sending" ? "Sending..." : <>Send inquiry <Icon name="send" size={18} /></>}
                  </button>
                  <a className="btn btn--ghost" href={waLink(waMessage())} target="_blank" rel="noopener noreferrer">
                    <WhatsAppGlyph size={18} /> Send via WhatsApp
                  </a>
                </div>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
