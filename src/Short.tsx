import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";
import timing from "./timing.json";

type Beat = { id: string; text: string; start: number; end: number; duration: number };

const palette = {
  ink: "#241c2b",
  teal: "#16a6a0",
  tealLight: "#63d2c4",
  mustard: "#f2c34e",
  skin: "#efc79f",
  hair: "#49313a",
  trousers: "#333541",
  wall: "#f0d9bd",
};

const captions: Record<string, string> = {
  hook: "POYRAZ TELEFONUNU KAYBETTİ!",
  search: "KOLTUKTA… YASTIKLARDA… BUZDOLABINDA!",
  help: "“TELEFONUMU GÖREN VAR MI?”",
  clue: "TELEFONUN IŞIĞIYLA ARAMAYA DEVAM ETTİ.",
  reveal: "“ELİNDEKİ NE POYRAZ?”",
  twist: "TELEFONUNU, TELEFONUNUN FENERİYLE ARIYORDU!",
  button: "PEKİ BUZDOLABINA NEDEN BAKMIŞTI?",
};

const Background: React.FC<{ scene: number }> = ({ scene }) => {
  const isKitchen = scene === 2;
  const isDark = scene === 3;
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDark ? "#29384c" : isKitchen ? "#f4dfc3" : "#f5e4d1"} />
          <stop offset="100%" stopColor={isDark ? "#172337" : isKitchen ? "#dfc5a5" : "#e7c8aa"} />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c49b7d" />
          <stop offset="100%" stopColor="#8f6b61" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#wall)" />
      <rect y="1390" width="1080" height="530" fill="url(#floor)" />
      <path d="M0 1390 H1080" stroke="#684e4a" strokeWidth="12" />
      <rect x="70" y="170" width="330" height="420" rx="14" fill="#b8d6dc" stroke="#76594d" strokeWidth="22" />
      <path d="M235 180 V580 M80 380 H390" stroke="#fff0d8" strokeWidth="14" opacity=".8" />
      {isKitchen ? (
        <>
          <rect x="690" y="360" width="290" height="800" rx="32" fill="#d9e1dc" stroke="#514b53" strokeWidth="18" />
          <rect x="715" y="390" width="240" height="340" rx="18" fill="#f4f4e8" />
          <path d="M720 750 H950" stroke="#8d9a96" strokeWidth="16" />
          <rect x="760" y="820" width="170" height="210" rx="12" fill="#b7c6c1" />
          <circle cx="920" cy="600" r="10" fill="#514b53" />
        </>
      ) : (
        <>
          <rect x="120" y="920" width="820" height="420" rx="80" fill="#5c9d91" stroke="#302b38" strokeWidth="26" />
          <rect x="155" y="1010" width="770" height="270" rx="60" fill="#79b6a7" />
          <path d="M150 1280 L120 1450 M910 1280 L960 1450" stroke="#40313c" strokeWidth="34" strokeLinecap="round" />
          <rect x="170" y="850" width="190" height="220" rx="40" fill="#e7b06e" stroke="#302b38" strokeWidth="18" />
        </>
      )}
      <rect x="0" y="0" width="1080" height="130" fill="#221f2d" opacity=".12" />
      {isDark && <rect width="1080" height="1920" fill="#071325" opacity=".38" />}
      <g opacity=".18" stroke="#fff" strokeWidth="5">
        <path d="M0 1540 H1080 M0 1660 H1080 M0 1780 H1080" />
      </g>
    </svg>
  );
};

const Poyraz: React.FC<{ scene: number }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 7) * 8;
  const searching = scene === 1 || scene === 2 || scene === 3;
  const shocked = scene === 4 || scene === 5;
  const scale = scene === 4 ? 1.16 : scene === 5 ? 1.28 : 1;
  const armAngle = searching ? Math.sin(frame / 5) * 10 - 18 : shocked ? 24 : -8;
  return (
    <svg viewBox="0 0 520 900" width="520" height="900" style={{ overflow: "visible" }}>
      <g transform={`translate(0 ${bob}) scale(${scale})`} stroke={palette.ink} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="260" cy="830" rx="180" ry="35" fill="#322b35" opacity=".22" stroke="none" />
        <path d="M190 610 L160 800 L220 810 L260 650 L300 810 L365 800 L330 610" fill={palette.trousers} />
        <path d="M180 800 Q170 850 115 850 L210 850 L230 820" fill={palette.mustard} />
        <path d="M300 820 Q330 850 390 850 L300 850 L275 820" fill={palette.mustard} />
        <path d="M155 390 Q260 350 365 390 L395 640 Q260 690 125 640 Z" fill={palette.teal} />
        <path d="M260 390 L260 650" stroke={palette.tealLight} strokeWidth="13" />
        <path d="M175 435 L345 435" stroke={palette.tealLight} strokeWidth="10" />
        <path d="M185 465 L130 580" fill="none" />
        <path d="M355 465 L400 575" fill="none" />
        <g transform={`rotate(${armAngle} 145 470)`}>
          <path d="M155 455 Q100 520 105 610 L150 625 L190 520" fill={palette.teal} />
          <circle cx="112" cy="620" r="32" fill={palette.skin} />
        </g>
        <g transform={`rotate(${shocked ? -15 : 10} 380 470)`}>
          <path d="M365 455 Q430 510 405 600 L365 615 L335 520" fill={palette.teal} />
          <circle cx="405" cy="610" r="32" fill={palette.skin} />
        </g>
        <ellipse cx="260" cy="270" rx="178" ry="205" fill={palette.skin} />
        <path d="M85 260 Q65 75 230 65 Q380 30 432 190 Q410 120 360 130 Q330 75 275 112 Q210 65 160 140 Q115 155 85 260" fill={palette.hair} />
        <path d="M110 175 Q125 95 205 92 M230 90 Q300 45 355 110 M365 115 Q420 140 420 215" fill="none" stroke="#72505a" strokeWidth="22" />
        <path d="M175 260 Q190 240 205 260 M310 260 Q325 240 340 260" fill="none" stroke={palette.ink} strokeWidth="16" />
        {shocked ? (
          <>
            <ellipse cx="190" cy="300" rx="18" ry="26" fill={palette.ink} stroke="none" />
            <ellipse cx="320" cy="300" rx="18" ry="26" fill={palette.ink} stroke="none" />
            <ellipse cx="255" cy="370" rx="30" ry="40" fill="#7c3941" stroke="none" />
          </>
        ) : (
          <>
            <circle cx="190" cy="300" r="16" fill={palette.ink} stroke="none" />
            <circle cx="320" cy="300" r="16" fill={palette.ink} stroke="none" />
            <path d="M220 375 Q260 390 300 370" fill="none" strokeWidth="14" />
          </>
        )}
        <rect x="360" y="545" width="78" height="135" rx="18" fill="#242735" />
        <rect x="370" y="555" width="58" height="110" rx="10" fill="#b7e6ef" stroke="none" />
        <circle cx="400" cy="668" r="6" fill="#e9f8fa" stroke="none" />
        <path d="M395 555 L420 555 L430 585 L395 585 Z" fill="#fff7b7" stroke="none" />
      </g>
    </svg>
  );
};

const Mom: React.FC = () => (
  <svg viewBox="0 0 300 650" width="300" height="650">
    <g stroke={palette.ink} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
      <path d="M90 280 L65 580 L125 580 L150 360 L180 580 L235 580 L210 280" fill="#735c73" />
      <path d="M65 580 L45 620 H135 L125 580 M180 580 L165 620 H255 L235 580" fill="#d5a65c" />
      <path d="M70 180 Q150 130 230 180 L245 390 Q150 430 55 390 Z" fill="#bd7e63" />
      <ellipse cx="150" cy="115" rx="105" ry="120" fill="#e8bd9d" />
      <path d="M45 125 Q25 -10 155 0 Q270 0 255 145 Q220 65 190 75 Q130 30 85 105" fill="#46323c" />
      <circle cx="115" cy="120" r="10" fill={palette.ink} stroke="none" />
      <circle cx="185" cy="120" r="10" fill={palette.ink} stroke="none" />
      <path d="M125 175 Q150 195 180 175" fill="none" strokeWidth="12" />
      <path d="M70 245 L20 350" fill="none" />
      <circle cx="18" cy="360" r="25" fill="#e8bd9d" />
      <path d="M230 245 L275 340" fill="none" />
      <circle cx="278" cy="350" r="25" fill="#e8bd9d" />
    </g>
  </svg>
);

const Scene: React.FC<{ beat: Beat; index: number }> = ({ beat, index }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 30, 150], [1, 1.04, 1.08], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [0, 12, 55], [0, 1, 1], { extrapolateRight: "clamp" });
  const showMom = index === 4 || index === 6;
  return (
    <AbsoluteFill style={{ backgroundColor: "#e7c8aa" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <Background scene={index} />
      </AbsoluteFill>
      <div style={{
        position: "absolute", top: 130, left: 55, right: 55, textAlign: "center",
        fontFamily: "Arial, sans-serif", fontWeight: 900, fontSize: 68,
        color: "#fffdf6", textShadow: "0 6px 0 #241c2b, 5px 9px 0 #241c2b",
        opacity: titleOpacity, letterSpacing: 2
      }}>
        {index === 0 ? "KAYIP TELEFON VAKASI" : index === 5 ? "BÜYÜK KEŞİF!" : ""}
      </div>
      <div style={{
        position: "absolute", left: index === 4 ? 100 : 280, top: index === 5 ? 500 : 620,
        transform: index === 5 ? "scale(1.12)" : "none"
      }}>
        <Poyraz scene={index} />
      </div>
      {showMom && <div style={{ position: "absolute", right: 12, top: 650 }}><Mom /></div>}
      {index === 3 && (
        <div style={{
          position: "absolute", left: 700, top: 690, width: 180, height: 180, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,248,176,.95), rgba(255,248,176,0) 70%)"
        }} />
      )}
      {index === 5 && (
        <div style={{
          position: "absolute", top: 410, left: 120, right: 120, padding: 28, borderRadius: 32,
          background: "#fff3b8", border: "10px solid #241c2b", textAlign: "center",
          color: "#241c2b", fontSize: 48, fontWeight: 900, fontFamily: "Arial"
        }}>
          EL FENERİ AÇIK!
        </div>
      )}
      <div style={{
        position: "absolute", bottom: 250, left: 52, right: 52, padding: "24px 30px",
        borderRadius: 28, background: "rgba(25,23,35,.88)", border: "5px solid #fff4dc",
        color: "#fff", textAlign: "center", fontFamily: "Arial, sans-serif",
        fontWeight: 900, fontSize: 43, lineHeight: 1.18, letterSpacing: .5
      }}>
        {captions[beat.id] || ""}
      </div>
      <div style={{
        position: "absolute", bottom: 110, left: 0, right: 0, textAlign: "center",
        color: "#fff7e9", fontSize: 27, fontWeight: 800, fontFamily: "Arial",
        textShadow: "0 3px 6px #241c2b"
      }}>
        POYRAZ'IN BAŞINA GELENLER
      </div>
    </AbsoluteFill>
  );
};

export const Short: React.FC = () => {
  const beats = (timing as { beats: Beat[] }).beats;
  return (
    <AbsoluteFill style={{ backgroundColor: "#171725" }}>
      {beats.map((beat, index) => (
        <Sequence
          key={beat.id}
          from={Math.round(beat.start * 30)}
          durationInFrames={Math.max(1, Math.round((beat.end - beat.start + 0.45) * 30))}
        >
          <Scene beat={beat} index={index} />
        </Sequence>
      ))}
      <Audio src={staticFile("audio/narration.wav")} volume={1} />
    </AbsoluteFill>
  );
};
