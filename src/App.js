import { useState, useEffect } from "react";

const STEPS = [
  {
    id: "concern",
    question: "What's your primary skin concern?",
    subtext: "We'll tailor your consultation around this.",
    options: ["Acne", "Pigmentation", "Hair Fall", "Anti-aging"],
    icons: ["✦", "◈", "◉", "❋"],
  },
  {
    id: "duration",
    question: "How long have you been dealing with this?",
    subtext: "Duration helps us understand the treatment depth needed.",
    options: ["Less than 1 month", "1 – 6 months", "6+ months"],
    icons: ["◌", "◎", "●"],
  },
  {
    id: "treatment",
    question: "Have you tried any treatment before?",
    subtext: "Prior treatments help us avoid repetition.",
    options: ["Yes, I have", "No, first time"],
    icons: ["◈", "◌"],
  },
  {
    id: "age",
    question: "What's your age group?",
    subtext: "Skin needs change significantly across decades.",
    options: ["18 – 25", "25 – 35", "35 and above"],
    icons: ["◌", "◎", "●"],
  },
  {
    id: "intent",
    question: "When are you looking to start?",
    subtext: "This helps us prioritise your consultation slot.",
    options: ["As soon as possible", "Within a month", "Just exploring"],
    icons: ["⚡", "◎", "◌"],
  },
];

const trackQuizStart = () =>
  console.log("[Sharanga] 🎯 trackQuizStart — Quiz initiated");

const trackStepComplete = (step, answer) =>
  console.log(
    `[Sharanga] ✅ trackStepComplete — Step: "${STEPS[step]?.id}" | Answer: "${answer}"`
  );

const trackWhatsAppClick = (answers) =>
  console.log("[Sharanga] 💬 trackWhatsAppClick — Final answers:", answers);

export default function App() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState({});
  const [animating, setAnimating] = useState(false);
  const [done, setDone] = useState(false);
  const [hoveredOption, setHoveredOption] = useState(null);
  const [hoveredCTA, setHoveredCTA] = useState(null);

  const progress = step < 0 ? 0 : Math.round(((step + 1) / STEPS.length) * 100);

  const startQuiz = () => {
    trackQuizStart();
    setStep(0);
  };

  const handleAnswer = (answer) => {
    if (animating) return;
    const currentStep = STEPS[step];
    const newAnswers = { ...answers, [currentStep.id]: answer };
    setAnswers(newAnswers);
    trackStepComplete(step, answer);

    setAnimating(true);
    setTimeout(() => {
      if (step + 1 >= STEPS.length) {
        setDone(true);
      } else {
        setStep((s) => s + 1);
      }
      setAnimating(false);
    }, 320);
  };

  const sendToWhatsApp = () => {
    trackWhatsAppClick(answers);
    const message = `Hello, I just completed the Sharanga Skin Quiz.

Here are my details:
- Skin Concern: ${answers.concern}
- Duration: ${answers.duration}
- Previous Treatment: ${answers.treatment}
- Age Group: ${answers.age}
- Consultation Timeline: ${answers.intent}

I would like to get a personalized consultation.`;
    const isMobile = /iPhone|Android/i.test(navigator.userAgent);
    const url = isMobile
      ? `https://wa.me/919899752482?text=${encodeURIComponent(message)}`
      : `https://web.whatsapp.com/send?phone=919899752482&text=${encodeURIComponent(
          message
        )}`;
    window.open(url, "_blank");
    window.open(url, "_blank");
  };
  const handleRetake = () => {
    setAnswers({});
    setDone(false);
    setStep(-1);
  };

  const fadeStyle = {
    opacity: animating ? 0 : 1,
    transform: animating ? "translateY(8px)" : "translateY(0)",
    transition: "opacity 0.28s ease, transform 0.3s ease",
  };

  const renderIntro = () => (
    <div style={fadeStyle}>
      <div
        style={{
          width: 68,
          height: 68,
          borderRadius: 20,
          background: "linear-gradient(135deg, #f0e6da, #dfc9b0)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
          margin: "0 auto 22px",
          boxShadow: "0 4px 18px rgba(184,146,106,0.22)",
        }}
      >
        🌿
      </div>

      <h1
        style={{
          fontSize: 23,
          fontWeight: 500,
          color: "#2c2420",
          textAlign: "center",
          letterSpacing: "-0.4px",
          lineHeight: 1.35,
          marginBottom: 10,
        }}
      >
        Understand your skin,
        <br />
        in 5 questions.
      </h1>

      <p
        style={{
          fontSize: 14,
          color: "#a89080",
          textAlign: "center",
          lineHeight: 1.65,
          marginBottom: 24,
        }}
      >
        Answer a few questions and our skin experts will build a personalised
        clinical plan just for you.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 28,
        }}
      >
        {["Dermatologist-backed", "Takes 60 seconds", "Free consultation"].map(
          (b) => (
            <span
              key={b}
              style={{
                padding: "5px 13px",
                borderRadius: 99,
                background: "rgba(214,191,167,0.18)",
                border: "1px solid rgba(214,191,167,0.45)",
                fontSize: 12,
                color: "#9a7a60",
                letterSpacing: "0.02em",
              }}
            >
              {b}
            </span>
          )
        )}
      </div>

      <button
        style={{
          width: "100%",
          padding: "15px",
          borderRadius: 16,
          border: "none",
          background:
            hoveredCTA === "start"
              ? "linear-gradient(135deg, #c49a6a, #b8926a)"
              : "linear-gradient(135deg, #caa87c, #b8926a)",
          color: "#fff",
          fontSize: 15,
          fontWeight: 500,
          cursor: "pointer",
          letterSpacing: "0.02em",
          transition: "all 0.22s cubic-bezier(0.4,0,0.2,1)",
          transform:
            hoveredCTA === "start"
              ? "scale(1.02) translateY(-1px)"
              : "scale(1)",
          boxShadow:
            hoveredCTA === "start"
              ? "0 8px 24px rgba(184,146,106,0.36)"
              : "0 4px 14px rgba(184,146,106,0.24)",
        }}
        onMouseEnter={() => setHoveredCTA("start")}
        onMouseLeave={() => setHoveredCTA(null)}
        onClick={startQuiz}
      >
        Begin Skin Analysis →
      </button>

      <p
        style={{
          textAlign: "center",
          fontSize: 11.5,
          color: "#c4b0a0",
          marginTop: 14,
          letterSpacing: "0.03em",
        }}
      >
        No sign-up required&nbsp;&nbsp;•&nbsp;&nbsp;100% private
      </p>
    </div>
  );

  const renderQuestion = () => {
    const current = STEPS[step];
    return (
      <div style={fadeStyle}>
        {/* Progress */}
        <div style={{ marginBottom: 26 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span
              style={{
                fontSize: 11.5,
                color: "#b8a898",
                letterSpacing: "0.04em",
              }}
            >
              Step {step + 1} of {STEPS.length}
            </span>
            <span
              style={{
                fontSize: 11.5,
                color: "#b8a898",
                letterSpacing: "0.04em",
              }}
            >
              {progress}%
            </span>
          </div>
          <div
            style={{
              height: 4,
              background: "rgba(214,191,167,0.28)",
              borderRadius: 99,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: 99,
                width: `${progress}%`,
                background: "linear-gradient(90deg, #c4a882, #b8926a)",
                transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)",
                boxShadow: "0 0 8px rgba(184,146,106,0.38)",
              }}
            />
          </div>
        </div>

        <p
          style={{
            fontSize: 19,
            fontWeight: 500,
            color: "#2c2420",
            marginBottom: 6,
            letterSpacing: "-0.3px",
            lineHeight: 1.35,
          }}
        >
          {current.question}
        </p>
        <p
          style={{
            fontSize: 13,
            color: "#a89080",
            marginBottom: 20,
            lineHeight: 1.55,
          }}
        >
          {current.subtext}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {current.options.map((opt, i) => {
            const key = `${step}-${i}`;
            const isHov = hoveredOption === key;
            return (
              <div
                key={opt}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "13px 16px",
                  borderRadius: 14,
                  border: `1px solid ${isHov ? "#d6bfa7" : "#ede7df"}`,
                  background: isHov
                    ? "linear-gradient(135deg, #fdf6f0, #f8efe5)"
                    : "linear-gradient(135deg, #fdfbf8, #faf7f3)",
                  cursor: "pointer",
                  transition: "all 0.22s cubic-bezier(0.4,0,0.2,1)",
                  transform: isHov
                    ? "scale(1.015) translateY(-1px)"
                    : "scale(1)",
                  boxShadow: isHov
                    ? "0 6px 20px rgba(184,146,106,0.11)"
                    : "0 1px 3px rgba(184,146,106,0.05)",
                }}
                onMouseEnter={() => setHoveredOption(key)}
                onMouseLeave={() => setHoveredOption(null)}
                onClick={() => handleAnswer(opt)}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 10,
                    background: "linear-gradient(135deg, #f0e6da, #e8d8c8)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    color: "#b8926a",
                    flexShrink: 0,
                  }}
                >
                  {current.icons[i]}
                </div>
                <span
                  style={{
                    fontSize: 14.5,
                    fontWeight: 400,
                    color: "#3a2e28",
                    letterSpacing: "-0.1px",
                    flex: 1,
                  }}
                >
                  {opt}
                </span>
                <span
                  style={{
                    fontSize: 14,
                    color: "#c4a882",
                    opacity: isHov ? 1 : 0,
                    transition: "opacity 0.2s",
                  }}
                >
                  →
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderResult = () => {
    const concern = answers.concern || "your skin concern";
    return (
      <div style={fadeStyle}>
        <div style={{ textAlign: "center", marginBottom: 6 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 14px",
              borderRadius: 99,
              background:
                "linear-gradient(135deg, rgba(214,191,167,0.3), rgba(196,168,143,0.18))",
              border: "1px solid rgba(214,191,167,0.5)",
              fontSize: 11.5,
              color: "#9a7a60",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 18,
            }}
          >
            <div
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "#b8926a",
              }}
            />
            Analysis Complete
          </div>
        </div>

        <h2
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: "#2c2420",
            letterSpacing: "-0.4px",
            lineHeight: 1.38,
            marginBottom: 10,
          }}
        >
          Your personalised consultation is ready
        </h2>

        <p
          style={{
            fontSize: 14,
            color: "#a89080",
            lineHeight: 1.6,
            marginBottom: 16,
          }}
        >
          Our skin expert will guide you with the right treatment plan.
        </p>

        <div
          style={{
            background: "linear-gradient(135deg, #fdf6f0, #f5ece3)",
            border: "1px solid #e8dbd0",
            borderRadius: 14,
            padding: "14px 16px",
            fontSize: 13.5,
            color: "#7a5c48",
            lineHeight: 1.6,
            marginBottom: 24,
          }}
        >
          Based on your concern of{" "}
          <span style={{ fontWeight: 600, color: "#b8926a" }}>{concern}</span>,
          we recommend targeted clinical guidance tailored to your skin profile
          and history.
        </div>

        <button
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: 16,
            border: "none",
            background:
              hoveredCTA === "wa"
                ? "linear-gradient(135deg, #1db84a, #1a9e40)"
                : "linear-gradient(135deg, #22c55e, #1fa855)",
            color: "#fff",
            fontSize: 15,
            fontWeight: 500,
            cursor: "pointer",
            letterSpacing: "0.01em",
            transition: "all 0.22s cubic-bezier(0.4,0,0.2,1)",
            transform:
              hoveredCTA === "wa" ? "scale(1.02) translateY(-1px)" : "scale(1)",
            boxShadow:
              hoveredCTA === "wa"
                ? "0 8px 24px rgba(31,168,85,0.35)"
                : "0 4px 14px rgba(31,168,85,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginBottom: 10,
          }}
          onMouseEnter={() => setHoveredCTA("wa")}
          onMouseLeave={() => setHoveredCTA(null)}
          onClick={sendToWhatsApp}
        >
          <span style={{ fontSize: 18 }}>💬</span>
          Get My Consultation on WhatsApp
        </button>

        <button
          style={{
            width: "100%",
            padding: "13px",
            borderRadius: 14,
            border: "1px solid #e8e3dc",
            background: hoveredCTA === "retake" ? "#f5ede3" : "#faf8f5",
            color: "#9a7a60",
            fontSize: 14,
            fontWeight: 400,
            cursor: "pointer",
            transition: "all 0.2s ease",
            letterSpacing: "0.01em",
          }}
          onMouseEnter={() => setHoveredCTA("retake")}
          onMouseLeave={() => setHoveredCTA(null)}
          onClick={handleRetake}
        >
          ↺ Retake Quiz
        </button>

        <p
          style={{
            textAlign: "center",
            fontSize: 11.5,
            color: "#c4b0a0",
            marginTop: 14,
            letterSpacing: "0.03em",
          }}
        >
          Takes less than 30 seconds&nbsp;&nbsp;•&nbsp;&nbsp;No spam, ever
        </p>
      </div>
    );
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { -webkit-font-smoothing: antialiased; }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(148deg, #fdf9f5 0%, #f5ede3 45%, #ede0d4 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'DM Sans', sans-serif",
          padding: "20px 16px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background orbs */}
        <div
          style={{
            position: "fixed",
            top: -120,
            right: -80,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(214,191,167,0.22) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "fixed",
            bottom: -100,
            left: -60,
            width: 360,
            height: 360,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(196,168,143,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Card */}
        <div
          style={{
            width: "100%",
            maxWidth: 420,
            background: "rgba(255,255,255,0.84)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderRadius: 28,
            padding: "34px 30px",
            boxShadow:
              "0 2px 4px rgba(160,132,107,0.04), 0 16px 48px rgba(160,132,107,0.14), inset 0 1px 0 rgba(255,255,255,0.9)",
            border: "1px solid rgba(232,227,220,0.55)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Top sheen line */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 1,
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.95) 50%, transparent 100%)",
            }}
          />

          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 22 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 4,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#b8926a",
                }}
              />
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  color: "#b8926a",
                  textTransform: "uppercase",
                }}
              >
                Sharanga
              </span>
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#b8926a",
                }}
              />
            </div>
            {!done && (
              <p
                style={{
                  fontSize: 13,
                  color: "#a89080",
                  letterSpacing: "0.01em",
                }}
              >
                Skin Analysis Quiz
              </p>
            )}
          </div>

          {/* Divider */}
          <div
            style={{
              height: 1,
              background:
                "linear-gradient(90deg, transparent, #e8e0d8, transparent)",
              marginBottom: 24,
            }}
          />

          {/* Content */}
          {done ? renderResult() : step < 0 ? renderIntro() : renderQuestion()}
        </div>

        <p
          style={{
            marginTop: 18,
            textAlign: "center",
            fontSize: 11,
            color: "#c8b8aa",
            letterSpacing: "0.05em",
          }}
        >
          © Sharanga Skin Clinic · Dermatology-grade care
        </p>
      </div>
    </>
  );
}
