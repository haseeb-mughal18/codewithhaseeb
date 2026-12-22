import { useState } from "react";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import {
  IconMapPin,
  IconMail,
  IconPhone,
  IconGlobe,
  IconSend,
  SocialIcon,
} from "./Icons";
import { socials, contactDetails } from "../data/socials";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setStatus("idle");
  };

  const subject = form.subject || `Portfolio enquiry from ${form.name}`;
  const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
  const mailto = `mailto:${contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  // The site is static, so Web3Forms relays the message to our inbox.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        // Form-encoded, not JSON: JSON needs a CORS preflight, which their firewall can reject.
        body: new URLSearchParams({
          access_key: contactDetails.web3formsKey,
          from_name: "Haseeb Mughal Portfolio",
          subject: `New enquiry from ${form.name}${form.subject && `: ${form.subject}`}`,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
        signal: AbortSignal.timeout(20000),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || `HTTP ${res.status}`);
      }
      setForm(EMPTY_FORM);
      setStatus("sent");
    } catch (err) {
      console.error("Contact form failed:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="wrap">
        <SectionTitle watermark="CONTACT">
          GET IN <span>TOUCH</span>
        </SectionTitle>

        <div className="contact-grid">
          <Reveal>
            <div className="contact-heading">
              DON'T BE <span>SHY!</span>
            </div>

            <p className="contact-p">
              Feel free to reach out for freelance work, full-time roles, or
              just to talk mobile development. I usually respond within 24
              hours.
            </p>

            <div className="contact-item">
              <div className="ic">
                <IconMapPin />
              </div>
              <div>
                <b>Address</b>
                <span>{contactDetails.address}</span>
              </div>
            </div>

            <a className="contact-item" href={`mailto:${contactDetails.email}`}>
              <div className="ic">
                <IconMail />
              </div>
              <div>
                <b>Email</b>
                <span>{contactDetails.email}</span>
              </div>
            </a>

            <a
              className="contact-item"
              href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
            >
              <div className="ic">
                <IconPhone />
              </div>
              <div>
                <b>Phone</b>
                <span>{contactDetails.phone}</span>
              </div>
            </a>

            {/* <a
              className="contact-item"
              href={contactDetails.websiteUrl}
              target="_blank"
              rel="noreferrer"
            >
              <div className="ic">
                <IconGlobe />
              </div>
              <div>
                <b>Website</b>
                <span>{contactDetails.website}</span>
              </div>
            </a> */}

            {/* <div className="contact-socials">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                >
                  <SocialIcon social={social} />
                </a>
              ))}
            </div> */}
          </Reveal>

          <Reveal as="form" className="contact-form" onSubmit={handleSubmit} index={1}>
            <div className="form-row">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={update("name")}
                disabled={status === "sending"}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={update("email")}
                disabled={status === "sending"}
                required
              />
            </div>

            <input
              type="text"
              placeholder="Subject"
              value={form.subject}
              onChange={update("subject")}
              disabled={status === "sending"}
            />

            <textarea
              placeholder="Your Message"
              value={form.message}
              onChange={update("message")}
              disabled={status === "sending"}
              required
            />

            <button
              type="submit"
              className="btn-yellow"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              <IconSend />
            </button>

            <div role="status">
              {status === "sent" && (
                <p className="form-note">
                  Thanks! Your message has been sent. I'll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="form-note form-note--error">
                  Your message couldn't be sent. Please try again, or{" "}
                  <a href={mailto}>send it from your email app</a>.
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
