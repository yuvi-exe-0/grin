import React, { useState, useRef, useEffect, useCallback } from "react";

const TOKENS = {
  bg: "#F1EEE7",
  bgDeep: "#E7E2D8",
  card: "#FAF8F4",
  ink: "#2B2620",
  inkSoft: "#6B655C",
  line: "#DDD7CB",
  plum: "#6B4B5C",
  plumDeep: "#503847",
  sage: "#8FA68E",
  sageDeep: "#5F7A5E",
  amber: "#C98A3E",
  amberDeep: "#8F5F26",
  brick: "#A94438",
  brickDeep: "#7A2F26",
};

const STATUS_COLOR = {
  clear: TOKENS.sage,
  watch: TOKENS.amber,
  urgent: TOKENS.brick,
};
const STATUS_DEEP = {
  clear: TOKENS.sageDeep,
  watch: TOKENS.amberDeep,
  urgent: TOKENS.brickDeep,
};
const STATUS_LABEL = { clear: "Clear", watch: "Worth watching", urgent: "See a dentist soon" };

function useFonts() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Work+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);
}

// The signature element: a smile-shaped arc meter that fills according to overall risk.
function SmileArc({ overall = "clear", size = 168 }) {
  const color = STATUS_COLOR[overall] || TOKENS.sage;
  const w = size;
  const h = size * 0.62;
  return (
    <svg width={w} height={h} viewBox="0 0 200 124" fill="none">
      <path
        d="M12 20 Q100 118 188 20"
        stroke={TOKENS.line}
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M12 20 Q100 118 188 20"
        stroke={color}
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray="330"
        strokeDashoffset="0"
        style={{ transition: "stroke 400ms ease" }}
      />
      <circle cx="12" cy="20" r="7" fill={color} />
      <circle cx="188" cy="20" r="7" fill={color} />
    </svg>
  );
}

function PhoneChrome({ children }) {
  return (
    <div
      style={{
        width: 380,
        maxWidth: "94vw",
        height: 760,
        maxHeight: "88vh",
        background: TOKENS.card,
        borderRadius: 40,
        border: `1px solid ${TOKENS.line}`,
        boxShadow: "0 30px 60px -20px rgba(43,38,32,0.35)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      <div
        style={{
          height: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          fontFamily: "Work Sans, sans-serif",
          fontSize: 12,
          fontWeight: 600,
          color: TOKENS.ink,
        }}
      >
        <span>9:41</span>
        <span style={{ letterSpacing: 1 }}>●●●</span>
      </div>
      <div style={{ flex: 1, overflowY: "auto" }}>{children}</div>
    </div>
  );
}

function Chip({ status }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "Work Sans, sans-serif",
        fontSize: 12,
        fontWeight: 600,
        color: STATUS_DEEP[status],
        background: `${STATUS_COLOR[status]}22`,
        padding: "4px 10px",
        borderRadius: 999,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: STATUS_COLOR[status],
          display: "inline-block",
        }}
      />
      {STATUS_LABEL[status]}
    </span>
  );
}

function PrimaryButton({ children, onClick, disabled, style }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%",
        padding: "15px 20px",
        borderRadius: 16,
        border: "none",
        background: disabled ? TOKENS.line : TOKENS.plum,
        color: disabled ? TOKENS.inkSoft : "#FBF6F2",
        fontFamily: "Work Sans, sans-serif",
        fontWeight: 600,
        fontSize: 15,
        cursor: disabled ? "default" : "pointer",
        transition: "transform 120ms ease, background 200ms ease",
        ...style,
      }}
      onMouseDown={(e) => !disabled && (e.currentTarget.style.transform = "scale(0.98)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, style }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "13px 20px",
        borderRadius: 16,
        border: `1px solid ${TOKENS.line}`,
        background: "transparent",
        color: TOKENS.ink,
        fontFamily: "Work Sans, sans-serif",
        fontWeight: 600,
        fontSize: 14,
        cursor: "pointer",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function Screen({ children, pad = 24 }) {
  return (
    <div style={{ padding: pad, minHeight: "100%", display: "flex", flexDirection: "column" }}>
      {children}
    </div>
  );
}

function Eyebrow({ children }) {
  return (
    <div
      style={{
        fontFamily: "Work Sans, sans-serif",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: TOKENS.plum,
        marginBottom: 8,
      }}
    >
      {children}
    </div>
  );
}

function Display({ children, size = 26, style }) {
  return (
    <h1
      style={{
        fontFamily: "Fraunces, serif",
        fontWeight: 500,
        fontSize: size,
        lineHeight: 1.15,
        color: TOKENS.ink,
        margin: 0,
        ...style,
      }}
    >
      {children}
    </h1>
  );
}

// ---- Screens ----

function WelcomeScreen({ onStart }) {
  return (
    <Screen>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 22 }}>
        <SmileArc overall="clear" size={140} />
        <div style={{ textAlign: "center" }}>
          <Eyebrow>Grin</Eyebrow>
          <Display size={28} style={{ marginBottom: 10 }}>
            See what your dentist{"\n"}would tell you.
          </Display>
          <p
            style={{
              fontFamily: "Work Sans, sans-serif",
              color: TOKENS.inkSoft,
              fontSize: 14,
              lineHeight: 1.6,
              maxWidth: 280,
              margin: "0 auto",
            }}
          >
            A 60-second photo scan. No appointment, no one watching, no card required.
          </p>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <PrimaryButton onClick={onStart}>Start my free scan</PrimaryButton>
        <p
          style={{
            fontFamily: "Work Sans, sans-serif",
            fontSize: 11,
            color: TOKENS.inkSoft,
            textAlign: "center",
            margin: 0,
          }}
        >
          Private by default. Never shown to anyone unless you choose to share it.
        </p>
      </div>
    </Screen>
  );
}

function CaptureScreen({ onImage, onBack }) {
  const inputRef = useRef(null);
  return (
    <Screen>
      <button
        onClick={onBack}
        style={{ alignSelf: "flex-start", background: "none", border: "none", color: TOKENS.inkSoft, fontFamily: "Work Sans, sans-serif", fontSize: 13, cursor: "pointer", padding: 0, marginBottom: 18 }}
      >
        ← Back
      </button>
      <Eyebrow>Step 1 of 1</Eyebrow>
      <Display size={22} style={{ marginBottom: 8 }}>Take or upload a clear photo</Display>
      <p style={{ fontFamily: "Work Sans, sans-serif", color: TOKENS.inkSoft, fontSize: 13.5, lineHeight: 1.6, marginBottom: 22 }}>
        Smile wide with teeth showing, in good light. One photo is enough to start.
      </p>
      <div
        onClick={() => inputRef.current && inputRef.current.click()}
        style={{
          flex: 1,
          border: `2px dashed ${TOKENS.line}`,
          borderRadius: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          cursor: "pointer",
          background: TOKENS.bg,
          minHeight: 260,
        }}
      >
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: `${TOKENS.plum}17`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={TOKENS.plum} strokeWidth="2">
            <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z" />
            <circle cx="12" cy="14" r="4" />
          </svg>
        </div>
        <span style={{ fontFamily: "Work Sans, sans-serif", fontWeight: 600, fontSize: 14, color: TOKENS.ink }}>
          Tap to take a photo
        </span>
        <span style={{ fontFamily: "Work Sans, sans-serif", fontSize: 12, color: TOKENS.inkSoft }}>
          or choose one from your library
        </span>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: "none" }}
        onChange={(e) => {
          const file = e.target.files && e.target.files[0];
          if (file) onImage(file);
        }}
      />
    </Screen>
  );
}

function AnalyzingScreen() {
  const [dots, setDots] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setDots((d) => (d + 1) % 4), 420);
    return () => clearInterval(t);
  }, []);
  return (
    <Screen>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
        <div style={{ animation: "grinPulse 1.6s ease-in-out infinite" }}>
          <SmileArc overall="clear" size={120} />
        </div>
        <style>{`@keyframes grinPulse { 0%,100% { opacity: 0.45 } 50% { opacity: 1 } }`}</style>
        <Display size={18}>Looking at your scan{".".repeat(dots)}</Display>
        <p style={{ fontFamily: "Work Sans, sans-serif", color: TOKENS.inkSoft, fontSize: 13, textAlign: "center", maxWidth: 240 }}>
          This stays on your device and your account only.
        </p>
      </div>
    </Screen>
  );
}

function ErrorScreen({ message, onRetry }) {
  return (
    <Screen>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, textAlign: "center" }}>
        <div style={{ width: 52, height: 52, borderRadius: "50%", background: `${TOKENS.brick}17`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 22 }}>—</span>
        </div>
        <Display size={18}>Couldn't read that scan</Display>
        <p style={{ fontFamily: "Work Sans, sans-serif", color: TOKENS.inkSoft, fontSize: 13.5, maxWidth: 260 }}>{message}</p>
      </div>
      <PrimaryButton onClick={onRetry}>Try another photo</PrimaryButton>
    </Screen>
  );
}

function TalkingPointsScreen({ report, onBack }) {
  const flagged = report.areas.filter((a) => a.status !== "clear");
  const points =
    flagged.length > 0
      ? flagged.map((a) => `Ask about ${a.name.toLowerCase()} — ${a.note}`)
      : ["Everything looked clear on my last self-scan — just confirming at my visit."];
  return (
    <Screen>
      <button
        onClick={onBack}
        style={{ alignSelf: "flex-start", background: "none", border: "none", color: TOKENS.inkSoft, fontFamily: "Work Sans, sans-serif", fontSize: 13, cursor: "pointer", padding: 0, marginBottom: 18 }}
      >
        ← Back to scan
      </button>
      <Eyebrow>For your next visit</Eyebrow>
      <Display size={22} style={{ marginBottom: 8 }}>Talking points card</Display>
      <p style={{ fontFamily: "Work Sans, sans-serif", color: TOKENS.inkSoft, fontSize: 13.5, lineHeight: 1.6, marginBottom: 20 }}>
        Bring this up with your dentist — no need to remember it on the spot.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        {points.map((p, i) => (
          <div
            key={i}
            style={{
              padding: "14px 16px",
              borderRadius: 14,
              background: TOKENS.bg,
              border: `1px solid ${TOKENS.line}`,
              fontFamily: "Work Sans, sans-serif",
              fontSize: 13.5,
              color: TOKENS.ink,
              lineHeight: 1.5,
            }}
          >
            {p}
          </div>
        ))}
      </div>
      <GhostButton onClick={onBack} style={{ marginTop: 16 }}>Done</GhostButton>
    </Screen>
  );
}

function UpgradeSheet({ onClose, onMaybeLater }) {
  const perks = [
    "Track changes over time, scan to scan",
    "Reminders tuned to your risk, not a generic 6 months",
    "A dentist referral the moment something's flagged",
  ];
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(43,38,32,0.45)",
        display: "flex",
        alignItems: "flex-end",
        zIndex: 10,
      }}
    >
      <div style={{ background: TOKENS.card, width: "100%", borderRadius: "24px 24px 0 0", padding: 24 }}>
        <Eyebrow>Grin+</Eyebrow>
        <Display size={20} style={{ marginBottom: 10 }}>See your trend, not just today</Display>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
          {perks.map((p) => (
            <div key={p} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ color: TOKENS.sageDeep, fontFamily: "Work Sans, sans-serif", fontWeight: 700 }}>✓</span>
              <span style={{ fontFamily: "Work Sans, sans-serif", fontSize: 13.5, color: TOKENS.ink }}>{p}</span>
            </div>
          ))}
        </div>
        <PrimaryButton onClick={onClose}>Try Grin+ — $7/mo</PrimaryButton>
        <GhostButton onClick={onMaybeLater} style={{ marginTop: 10, border: "none" }}>
          Maybe later
        </GhostButton>
      </div>
    </div>
  );
}

function HistoryScreen({ scans, onNewScan }) {
  return (
    <Screen>
      <Eyebrow>Your scans</Eyebrow>
      <Display size={22} style={{ marginBottom: 16 }}>History</Display>
      {scans.length === 0 ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, textAlign: "center" }}>
          <p style={{ fontFamily: "Work Sans, sans-serif", color: TOKENS.inkSoft, fontSize: 13.5, maxWidth: 220 }}>
            Nothing saved yet. Your first scan will show up here.
          </p>
          <PrimaryButton onClick={onNewScan} style={{ width: "auto", padding: "12px 20px" }}>
            Start a scan
          </PrimaryButton>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {scans.map((s, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 14px",
                borderRadius: 14,
                border: `1px solid ${TOKENS.line}`,
                background: TOKENS.bg,
              }}
            >
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: `${STATUS_COLOR[s.overall]}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: STATUS_COLOR[s.overall], display: "inline-block" }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "Work Sans, sans-serif", fontWeight: 600, fontSize: 13.5, color: TOKENS.ink }}>{s.summary}</div>
                <div style={{ fontFamily: "Work Sans, sans-serif", fontSize: 11.5, color: TOKENS.inkSoft }}>{s.when}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Screen>
  );
}

function BottomNav({ active, onChange }) {
  const items = [
    { id: "scan", label: "Scan" },
    { id: "history", label: "History" },
  ];
  return (
    <div style={{ display: "flex", borderTop: `1px solid ${TOKENS.line}`, background: TOKENS.card }}>
      {items.map((it) => (
        <button
          key={it.id}
          onClick={() => onChange(it.id)}
          style={{
            flex: 1,
            padding: "12px 0 14px",
            background: "none",
            border: "none",
            fontFamily: "Work Sans, sans-serif",
            fontWeight: 600,
            fontSize: 12.5,
            color: active === it.id ? TOKENS.plum : TOKENS.inkSoft,
            cursor: "pointer",
          }}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

function ReportScreen({ report, onSave, onRetake, saved, onTalkingPoints }) {
  return (
    <Screen pad={0}>
      <div style={{ padding: "24px 24px 0" }}>
        <Eyebrow>Your scan · just now</Eyebrow>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "6px 24px 18px" }}>
        <SmileArc overall={report.overall} size={150} />
        <Display size={20} style={{ marginTop: 10, textAlign: "center" }}>{report.summary}</Display>
      </div>

      {report.overall === "urgent" && (
        <div
          style={{
            margin: "0 24px 16px",
            padding: "14px 16px",
            borderRadius: 14,
            background: `${TOKENS.brick}14`,
            border: `1px solid ${TOKENS.brick}44`,
          }}
        >
          <p style={{ fontFamily: "Work Sans, sans-serif", fontWeight: 700, fontSize: 13, color: TOKENS.brickDeep, margin: 0 }}>
            Please see a dentist soon — this isn't something to wait on.
          </p>
        </div>
      )}

      <div style={{ padding: "0 24px" }}>
        {report.areas.map((a) => (
          <div
            key={a.name}
            style={{
              padding: "14px 0",
              borderBottom: `1px solid ${TOKENS.line}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontFamily: "Work Sans, sans-serif", fontWeight: 600, fontSize: 14, color: TOKENS.ink }}>{a.name}</span>
              <Chip status={a.status} />
            </div>
            <p style={{ fontFamily: "Work Sans, sans-serif", fontSize: 13, color: TOKENS.inkSoft, margin: 0, lineHeight: 1.5 }}>{a.note}</p>
          </div>
        ))}
      </div>

      <div style={{ padding: "18px 24px 8px" }}>
        <p style={{ fontFamily: "Work Sans, sans-serif", fontSize: 11.5, color: TOKENS.inkSoft, lineHeight: 1.6 }}>
          Grin gives a general sense of what to watch for from a photo. It isn't a diagnosis and doesn't replace a dentist.
        </p>
      </div>

      <div style={{ padding: "8px 24px 26px", display: "flex", flexDirection: "column", gap: 10 }}>
        <PrimaryButton onClick={onSave} disabled={saved}>
          {saved ? "Saved to your scans" : "Save this scan"}
        </PrimaryButton>
        <GhostButton onClick={onTalkingPoints}>Get talking points for my next visit</GhostButton>
        <GhostButton onClick={onRetake} style={{ border: "none" }}>Scan again</GhostButton>
      </div>
    </Screen>
  );
}

// ---- App shell ----

const STEP = {
  WELCOME: "welcome",
  CAPTURE: "capture",
  ANALYZING: "analyzing",
  REPORT: "report",
  ERROR: "error",
  TALKING_POINTS: "talking_points",
  HISTORY: "history",
};

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = () => reject(new Error("Could not read that image."));
    reader.readAsDataURL(file);
  });
}

export default function App() {
  useFonts();
  const [step, setStep] = useState(STEP.WELCOME);
  const [report, setReport] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [saved, setSaved] = useState(false);
  const [savedScans, setSavedScans] = useState([]);
  const [showUpgrade, setShowUpgrade] = useState(false);

  const runAnalysis = useCallback(async (file) => {
    setStep(STEP.ANALYZING);
    setSaved(false);
    try {
      const base64 = await fileToBase64(file);
      const mediaType = file.type || "image/jpeg";

      const systemPrompt = `You are the scan-analysis engine inside "Grin", a consumer wellness app that gives people a plain-English, private first look at their teeth and gums from a single photo. You are not a dentist and never claim to diagnose. Be calm, warm, and non-alarmist, but always err toward flagging things rather than missing something.

Look at the photo and respond with ONLY a JSON object, no markdown fences, no commentary, in exactly this shape:
{
  "isMouthPhoto": true or false,
  "overall": "clear" | "watch" | "urgent",
  "summary": "one short plain-English sentence, max 12 words, e.g. 'Looking mostly clear, one small thing to watch.'",
  "areas": [
    {"name": "Enamel & cavities", "status": "clear|watch|urgent", "note": "one plain sentence, no jargon"},
    {"name": "Gum line", "status": "clear|watch|urgent", "note": "one plain sentence, no jargon"},
    {"name": "Plaque & staining", "status": "clear|watch|urgent", "note": "one plain sentence, no jargon"},
    {"name": "Alignment & wear", "status": "clear|watch|urgent", "note": "one plain sentence, no jargon"}
  ]
}

If the photo does not clearly show teeth/mouth, set isMouthPhoto to false and leave the other fields as reasonable placeholders. If anything looks like it could be an urgent issue (severe swelling, visible infection signs, trauma), set overall to "urgent" and reflect that in the relevant area and summary. Never include text outside the JSON object.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: systemPrompt,
          messages: [
            {
              role: "user",
              content: [
                { type: "image", source: { type: "base64", media_type: mediaType, data: base64 } },
                { type: "text", text: "Analyze this photo for the Grin app and return the JSON exactly as specified." },
              ],
            },
          ],
        }),
      });

      const data = await response.json();
      const textBlock = (data.content || []).map((b) => b.text || "").join("");
      const cleaned = textBlock.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);

      if (!parsed.isMouthPhoto) {
        setErrorMsg("That photo doesn't look like it shows teeth clearly. Try a well-lit, front-facing smile.");
        setStep(STEP.ERROR);
        return;
      }

      setReport(parsed);
      setStep(STEP.REPORT);
    } catch (err) {
      setErrorMsg("Something went wrong reading that scan. Please try again with a clear, well-lit photo.");
      setStep(STEP.ERROR);
    }
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `radial-gradient(circle at 20% 15%, ${TOKENS.bgDeep} 0%, ${TOKENS.bg} 55%)`,
        padding: 20,
      }}
    >
      <PhoneChrome>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", height: "100%" }}>
          <div style={{ flex: 1, overflowY: "auto" }}>
            {step === STEP.WELCOME && <WelcomeScreen onStart={() => setStep(STEP.CAPTURE)} />}
            {step === STEP.CAPTURE && (
              <CaptureScreen onImage={runAnalysis} onBack={() => setStep(STEP.WELCOME)} />
            )}
            {step === STEP.ANALYZING && <AnalyzingScreen />}
            {step === STEP.ERROR && (
              <ErrorScreen message={errorMsg} onRetry={() => setStep(STEP.CAPTURE)} />
            )}
            {step === STEP.REPORT && report && (
              <ReportScreen
                report={report}
                saved={saved}
                onSave={() => {
                  setSaved(true);
                  setSavedScans((prev) => [
                    { ...report, when: "Just now" },
                    ...prev,
                  ]);
                  setShowUpgrade(true);
                }}
                onRetake={() => {
                  setSaved(false);
                  setStep(STEP.CAPTURE);
                }}
                onTalkingPoints={() => setStep(STEP.TALKING_POINTS)}
              />
            )}
            {step === STEP.TALKING_POINTS && report && (
              <TalkingPointsScreen report={report} onBack={() => setStep(STEP.REPORT)} />
            )}
            {step === STEP.HISTORY && (
              <HistoryScreen scans={savedScans} onNewScan={() => setStep(STEP.CAPTURE)} />
            )}
          </div>

          {(step === STEP.HISTORY || (step === STEP.REPORT && saved)) && !showUpgrade && (
            <BottomNav
              active={step === STEP.HISTORY ? "history" : "scan"}
              onChange={(id) => setStep(id === "history" ? STEP.HISTORY : STEP.CAPTURE)}
            />
          )}

          {showUpgrade && (
            <UpgradeSheet
              onClose={() => setShowUpgrade(false)}
              onMaybeLater={() => setShowUpgrade(false)}
            />
          )}
        </div>
      </PhoneChrome>
    </div>
  );
}
