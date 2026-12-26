import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowUpRight, Check, X } from "lucide-react";

import Parallax from "./editorial/Parallax";
import ScrollLinked from "./editorial/ScrollLinked";
import ScrubText from "./editorial/ScrubText";
import SectionBand from "./editorial/SectionBand";
import SectionLabel from "./editorial/SectionLabel";
import WordReveal from "./editorial/WordReveal";
import { cinematicEasing } from "@/hooks/useScrollVelocity";
import { SEO_PROFILE } from "@/lib/seo";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/maqdlbza";
const EMPTY_FORM = Object.freeze({ name: "", email: "", message: "" });

const DIRECT_LINKS = Object.freeze([
  { label: "Email", value: SEO_PROFILE.email, href: `mailto:${SEO_PROFILE.email}` },
  { label: "GitHub", value: "github.com/Rishi9822", href: SEO_PROFILE.githubUrl, external: true },
  { label: "LinkedIn", value: "rishi-patel-091226291", href: SEO_PROFILE.linkedinUrl, external: true },
  { label: "Based in", value: "Nagpur, India" },
]);

const LEDE =
  "Launching a product, rebuilding a site, or hiring a developer who cares about the details? Send me the brief. A clear message gets a clear, personal reply.";

const Contact = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const isMountedRef = useRef(true);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMessageChange = (e) => {
    const { value } = e.target;
    setFormData((prev) => ({ ...prev, message: value }));
  };

  useEffect(() => {
    // Keep ref accurate across React StrictMode mount/unmount checks in development.
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!showSuccessModal) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowSuccessModal(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showSuccessModal]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");
    const abortController = new AbortController();
    const timeoutId = window.setTimeout(() => abortController.abort(), 15000);

    try {
      const formPayload = new FormData();
      formPayload.append("name", formData.name.trim());
      formPayload.append("email", formData.email.trim());
      formPayload.append("message", formData.message.trim());
      formPayload.append("_subject", "New portfolio contact submission");

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        signal: abortController.signal,
        body: formPayload,
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      if (isMountedRef.current) {
        setFormData(EMPTY_FORM);
        setShowSuccessModal(true);
      }
    } catch (error) {
      if (!isMountedRef.current) return;

      const isTimeout = error instanceof DOMException && error.name === "AbortError";
      setSubmitError(
        isTimeout
          ? "Request timed out. Please check your connection and try again."
          : "Message could not be sent right now. Please try again in a moment."
      );
    } finally {
      window.clearTimeout(timeoutId);
      if (isMountedRef.current) {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section
      id="contact"
      tabIndex="-1"
      className="ed-section ed-section--clip ed-section--band"
      aria-labelledby="contact-title"
    >
      <SectionBand word="Contact" reverse />
      <div className="ed-wrap">
        <SectionLabel index="06" label="Contact" />

        <div className="ct-grid">
          <div className="ct-intro">
            <WordReveal id="contact-title" text="Let's build something good." className="ed-h2" drift />
            <ScrubText className="ed-body" text={LEDE} />

            <p className="ct-status">
              <i aria-hidden="true" />
              Open to opportunities
            </p>

            <dl className="ct-direct">
              {DIRECT_LINKS.map((item) => (
                <div key={item.label} className="ct-direct-row">
                  <dt>{item.label}</dt>
                  <dd>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {item.value}
                        <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Parallax speed={-0.22}>
          <ScrollLinked>
            <form onSubmit={handleSubmit} action={FORMSPREE_ENDPOINT} method="POST" className="ct-form">
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <div className="ct-field">
                <label htmlFor="name">
                  <span>01</span>Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleFieldChange}
                  autoComplete="name"
                  required
                  placeholder="Your name"
                />
              </div>

              <div className="ct-field">
                <label htmlFor="email">
                  <span>02</span>Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleFieldChange}
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                />
              </div>

              <div className="ct-field">
                <label htmlFor="message">
                  <span>03</span>Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleMessageChange}
                  required
                  rows={5}
                  placeholder="Tell me about the project, the timeline, or just say hi."
                />
              </div>

              {submitError ? (
                <motion.p
                  role="alert"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="ct-error"
                >
                  <AlertCircle size={16} aria-hidden="true" />
                  {submitError}
                </motion.p>
              ) : null}

              <div className="ct-actions">
                <button type="submit" disabled={isSubmitting} className="ct-submit">
                  {isSubmitting ? "Sending…" : "Send message"}
                  <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
                </button>
                <p className="ct-note">Goes straight to my inbox.</p>
              </div>
            </form>
          </ScrollLinked>
          </Parallax>
        </div>
      </div>

      <AnimatePresence>
        {showSuccessModal ? (
          <motion.div
            className="ct-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSuccessModal(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-success-title"
              aria-describedby="contact-success-description"
              className="ct-modal"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: cinematicEasing.reveal }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                className="ct-modal-close"
                aria-label="Close success message"
              >
                <X size={18} strokeWidth={1.6} />
              </button>

              <span className="ct-modal-check" aria-hidden="true">
                <Check size={22} strokeWidth={2} />
              </span>

              <h3 id="contact-success-title">Message sent.</h3>
              <p id="contact-success-description">Thanks for reaching out. I&apos;ll get back to you soon.</p>

              <button type="button" onClick={() => setShowSuccessModal(false)} className="ct-submit">
                Continue browsing
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
