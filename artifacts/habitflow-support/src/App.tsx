import { useState, useEffect, useRef } from "react";

const faqs = [
  {
    question: "How do I cancel my subscription?",
    answer:
      "Go to your iPhone Settings → Tap your Apple ID at the top → Subscriptions → Find HabitFlow → Tap Cancel Subscription. Your access continues until the end of the current billing period.",
  },
  {
    question: "How do I restore my purchases?",
    answer:
      "Open HabitFlow → Go to Settings inside the app → Tap \"Restore Purchases\". Make sure you are signed in with the same Apple ID used for the original purchase.",
  },
  {
    question: "I forgot my password. How do I reset it?",
    answer:
      "On the login screen, tap \"Forgot Password\" and enter your email address. You will receive a password reset link within a few minutes. Check your spam folder if you do not see it.",
  },
  {
    question: "The app is crashing or not working properly.",
    answer:
      "First try closing and fully restarting the app. If the problem continues, uninstall HabitFlow and reinstall it from the App Store. If the issue persists, email us at support@habitflow.app with your device model and iOS version.",
  },
  {
    question: "How do I delete my account and data?",
    answer:
      "Email support@habitflow.app with the subject line \"Delete My Account\". We will permanently delete your account and all associated data within 48 hours.",
  },
  {
    question: "Why was I charged after cancelling?",
    answer:
      "Subscriptions are managed entirely by Apple. If you believe you were charged incorrectly, visit reportaproblem.apple.com or contact us and we will do our best to assist you.",
  },
  {
    question: "How do I track my habits?",
    answer:
      "Open the app and tap the + button on the Home screen to add a new habit. Set your frequency, reminder time, and start tracking right away.",
  },
];

function useScrollFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function FadeSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useScrollFadeIn();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      {children}
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        marginBottom: "12px",
        overflow: "hidden",
        border: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 24px",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          gap: "16px",
        }}
        aria-expanded={open}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            color: "#1A1A1A",
            lineHeight: "1.5",
          }}
        >
          {question}
        </span>
        <span
          style={{
            flexShrink: 0,
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: open ? "#2D5A3D" : "#F0F0F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.3s ease",
            color: open ? "#ffffff" : "#555555",
            fontSize: "18px",
            fontWeight: 400,
            lineHeight: 1,
          }}
        >
          {open ? "−" : "+"}
        </span>
      </button>
      <div
        ref={contentRef}
        style={{
          maxHeight: open ? "400px" : "0",
          overflow: "hidden",
          transition: "max-height 0.3s ease",
        }}
      >
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "14px",
            color: "#555555",
            lineHeight: "1.7",
            padding: "0 24px 20px",
            margin: 0,
          }}
        >
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#ffffff", minHeight: "100vh" }}>
      {/* HEADER */}
      <header
        style={{
          background: "linear-gradient(135deg, #2D5A3D 0%, #1F4332 100%)",
          padding: "64px 24px 56px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "18px",
              background: "#1F4332",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              border: "2px solid rgba(255,255,255,0.1)",
            }}
          >
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="flameGrad" x1="22" y1="4" x2="22" y2="42" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F4A030" />
                  <stop offset="100%" stopColor="#E05A1E" />
                </linearGradient>
              </defs>
              <path
                d="M22 4C22 4 14 14 14 22C14 26.4 17.6 30 22 30C26.4 30 30 26.4 30 22C30 18 26 14 24 10C24 10 28 16 24 20C23.2 16.4 20 13.6 20 13.6C20 13.6 22 22 18 24C18 20.8 16 18.4 16 16C14.4 18 14 20 14 22C14 27.5 17.5 40 22 40C26.5 40 30 27.5 30 22C30 14 22 4 22 4Z"
                fill="url(#flameGrad)"
              />
            </svg>
          </div>
          <h1
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 6vw, 40px)",
              color: "#F0EAD6",
              margin: "0 0 12px",
              letterSpacing: "-0.5px",
            }}
          >
            HabitFlow
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: "clamp(15px, 3vw, 18px)",
              color: "rgba(240, 234, 214, 0.8)",
              margin: 0,
            }}
          >
            We're here to help you succeed
          </p>
        </div>
      </header>

      {/* CONTACT SUPPORT */}
      <FadeSection>
        <section style={{ padding: "64px 24px", textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(22px, 4vw, 30px)",
              color: "#1A1A1A",
              marginBottom: "12px",
            }}
          >
            Contact Support
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "15px",
              color: "#555555",
              lineHeight: "1.6",
              marginBottom: "32px",
              maxWidth: "420px",
              margin: "0 auto 32px",
            }}
          >
            Having trouble? Our support team typically responds within 24 hours.
          </p>
          <a
            href="mailto:support@habitflow.app"
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
            style={{
              display: "inline-block",
              background: ctaHovered ? "#F4A030" : "#E05A1E",
              color: "#ffffff",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "16px",
              padding: "16px 40px",
              borderRadius: "12px",
              textDecoration: "none",
              transition: "background 0.25s ease, transform 0.15s ease, box-shadow 0.25s ease",
              transform: ctaHovered ? "translateY(-2px)" : "translateY(0)",
              boxShadow: ctaHovered
                ? "0 8px 24px rgba(224, 90, 30, 0.35)"
                : "0 4px 14px rgba(224, 90, 30, 0.25)",
              letterSpacing: "0.01em",
            }}
          >
            ✉️ Email Us
          </a>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              color: "#888888",
              marginTop: "16px",
            }}
          >
            Average response time: under 24 hours
          </p>
        </section>
      </FadeSection>

      {/* DIVIDER */}
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "0 24px" }}>
        <hr style={{ border: "none", borderTop: "1px solid #EEEEEE" }} />
      </div>

      {/* FAQ */}
      <FadeSection>
        <section style={{ padding: "64px 24px", maxWidth: "680px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(22px, 4vw, 30px)",
              color: "#1A1A1A",
              marginBottom: "32px",
              textAlign: "center",
            }}
          >
            Frequently Asked Questions
          </h2>
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </section>
      </FadeSection>

      {/* PRIVACY POLICY */}
      <FadeSection>
        <section
          style={{
            background: "#F9F9F9",
            padding: "56px 24px",
            textAlign: "center",
          }}
        >
          <div style={{ maxWidth: "480px", margin: "0 auto" }}>
            <div style={{ fontSize: "36px", marginBottom: "16px" }}>🔒</div>
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(18px, 3vw, 24px)",
                color: "#1A1A1A",
                marginBottom: "10px",
              }}
            >
              Your Privacy Matters
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                color: "#555555",
                lineHeight: "1.6",
                marginBottom: "20px",
              }}
            >
              We are committed to protecting your personal data.
            </p>
            <a
              href="#"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                fontWeight: 600,
                color: "#2D5A3D",
                textDecoration: "none",
                borderBottom: "2px solid rgba(45, 90, 61, 0.3)",
                paddingBottom: "2px",
                transition: "border-color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#2D5A3D")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(45, 90, 61, 0.3)")}
            >
              Read our Privacy Policy →
            </a>
          </div>
        </section>
      </FadeSection>

      {/* FOOTER */}
      <footer
        style={{
          background: "#1F4332",
          padding: "40px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              color: "#F0EAD6",
              marginBottom: "6px",
            }}
          >
            © 2025 HabitFlow. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              color: "rgba(240, 234, 214, 0.7)",
              marginBottom: "20px",
            }}
          >
            Available on the App Store
          </p>
          <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="#"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                color: "#F4A030",
                textDecoration: "none",
                transition: "opacity 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Privacy Policy
            </a>
            <span style={{ color: "rgba(240, 234, 214, 0.3)", fontSize: "13px" }}>|</span>
            <a
              href="mailto:support@habitflow.app"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                color: "#F4A030",
                textDecoration: "none",
                transition: "opacity 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Contact Us
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
