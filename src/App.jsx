import React, { useState, useEffect, useRef, useCallback } from "react";
import * as Tone from "tone";
import { Volume2, VolumeX, ChevronLeft, ChevronRight } from "lucide-react";

const MELODY = [
  "G4", "G4", "A4", "G4", "C5", "B4", null,
  "G4", "G4", "A4", "G4", "D5", "C5", null,
  "G4", "G4", "G5", "E5", "C5", "B4", "A4", null,
  "F5", "F5", "E5", "C5", "D5", "C5", null, null,
];

const NAME = "Priyanshu";

const COLORS = {
  bg: "#120A1F",
  bg2: "#1E1033",
  gold: "#F4C95D",
  pink: "#FF6FA5",
  lavender: "#C9B6E4",
  cream: "#FDF6EC",
  red: "#FF5E5E",
};

const SCENES = [
  {
    tag: "Scene 1",
    title: "Chudail Declared",
    body: `"Chudail" aur "Dayan" bolke tujhe gussa dilana( aur ishshe bhi zayada tumko chomu bol ke gussa dilana), phir jo mahabharat chhidti hai — us se badhkar entertainment kahin nahi milta.`,
    accent: COLORS.pink,
    photo: "/images/school.jpg",
  },
  {
    tag: "Scene 2",
    title: "The Boyfriend Files",
    body: `Tere saare (kathit, allegedly) boyfriends ke naam lekar chidhana — ye mera favorite sport rha hai, aur rahega.`,
    accent: COLORS.gold,
    photo: "/images/mall.jpg",
  },
  {
    tag: "Scene 3",
    title: "Bhaiya Mode: Activated",
    body: `Sabse zyada maza tab aata hai jab tu kisi problem me ho, aur baat karni ho — ek hi awaaz nikalti hai... "Bhaiya".`,
    accent: COLORS.lavender,
    photo: "/images/saree1.jpg",
  },
  {
    tag: "Scene 4",
    title: "Chor Insaan",
    body: `Aur jab dalil khatam ho jaye, tera brahmastra ek hi hota hai — "Chor Insaan". Case closed, har baar.`,
    accent: COLORS.red,
    photo: "/images/saree2.jpg",
  },
];

// ---------- Tilt (parallax) hook ----------
function useTilt(maxTilt = 10) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  const handlePointerMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ x: py * -maxTilt, y: px * maxTilt });
    },
    [maxTilt]
  );

  const reset = useCallback(() => setTilt({ x: 0, y: 0 }), []);

  return { ref, tilt, handlePointerMove, reset };
}

function Stars() {
  const stars = useRef(
    Array.from({ length: 45 }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 3,
    }))
  ).current;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 2 }}>
      {stars.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: COLORS.cream,
            opacity: 0.6,
            animation: `twinkle 3s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function ConfettiBurst({ active }) {
  const pieces = useRef(
    Array.from({ length: 70 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: [COLORS.gold, COLORS.pink, COLORS.lavender, COLORS.cream][i % 4],
      delay: Math.random() * 0.7,
      duration: 2.2 + Math.random() * 1.6,
      rotate: Math.random() * 360,
      size: 6 + Math.random() * 6,
    }))
  ).current;

  if (!active) return null;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 30 }}>
      {pieces.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            top: "-20px",
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.4,
            background: p.color,
            transform: `rotate(${p.rotate}deg)`,
            animation: `fall ${p.duration}s ease-in ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  );
}

// Blurred, Ken-Burns-animated photo background for a scene
function PhotoBackdrop({ src, keyProp }) {
  return (
    <div
      key={keyProp}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -20,
          backgroundImage: `url(${src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(6px) saturate(0.9) brightness(0.55)",
          animation: "kenburns 9s ease-in-out infinite alternate",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, rgba(18,10,31,0.55) 0%, rgba(18,10,31,0.75) 55%, rgba(18,10,31,0.95) 100%)`,
        }}
      />
    </div>
  );
}

function TitleCard() {
  const { ref, tilt, handlePointerMove, reset } = useTilt(8);

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={{ position: "relative", height: "100%" }}
    >
      <PhotoBackdrop src="/images/saree2.jpg" keyProp="title" />
      <div
        style={{
          position: "relative",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          textAlign: "center",
          padding: "0 24px",
          transform: `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 0.15s ease-out",
        }}
      >
        <div
          style={{
            width: 128,
            height: 128,
            borderRadius: "50%",
            padding: 4,
            background: `conic-gradient(${COLORS.gold}, ${COLORS.pink}, ${COLORS.lavender}, ${COLORS.gold})`,
            boxShadow: "0 0 30px rgba(244,201,93,0.45)",
            marginBottom: 18,
            animation: "fadeIn 0.9s ease both",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              overflow: "hidden",
              border: `3px solid ${COLORS.bg}`,
            }}
          >
            <img
              src="/images/mall.jpg"
              alt={NAME}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>

        <p
          style={{
            color: COLORS.lavender,
            fontSize: 12,
            letterSpacing: 4,
            textTransform: "uppercase",
            opacity: 0.85,
            margin: 0,
            animation: "fadeIn 0.8s ease forwards",
            textShadow: "0 1px 8px rgba(0,0,0,0.7)",
          }}
        >
          A totally biased production
        </p>
        <h1
          style={{
            color: COLORS.gold,
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: 1,
            margin: "14px 0 0",
            animation: "fadeIn 1s ease 0.3s both",
            textShadow: "0 0 24px rgba(244,201,93,0.5)",
          }}
        >
          The {NAME} Chronicles
        </h1>
        <p
          style={{
            color: COLORS.cream,
            fontSize: 14,
            opacity: 0.9,
            marginTop: 12,
            animation: "fadeIn 1s ease 0.6s both",
            textShadow: "0 1px 8px rgba(0,0,0,0.7)",
          }}
        >
          4 legendary scenes. 1 birthday.
        </p>
      </div>
    </div>
  );
}

function SceneView({ scene, index, total }) {
  const { ref, tilt, handlePointerMove, reset } = useTilt(4);

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={{ position: "relative", height: "100%" }}
    >
      <PhotoBackdrop src={scene.photo} keyProp={scene.title} />
      <div
        style={{
          position: "relative",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          textAlign: "center",
          padding: "0 28px",
          transform: `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 0.15s ease-out",
        }}
      >
        <div
          style={{
            width: 46,
            height: 2,
            background: scene.accent,
            marginBottom: 20,
            animation: "growLine 0.5s ease forwards",
            boxShadow: `0 0 10px ${scene.accent}`,
          }}
        />
        <p
          style={{
            color: scene.accent,
            fontSize: 12,
            letterSpacing: 3,
            textTransform: "uppercase",
            margin: 0,
            opacity: 0.95,
          }}
        >
          {scene.tag} / {index + 1} of {total}
        </p>
        <h2
          style={{
            color: COLORS.cream,
            fontSize: 24,
            fontWeight: 700,
            margin: "10px 0 18px",
            letterSpacing: 0.5,
            textShadow: "0 2px 12px rgba(0,0,0,0.6)",
          }}
        >
          {scene.title}
        </h2>
        <p
          style={{
            color: COLORS.cream,
            fontSize: 15,
            lineHeight: 1.7,
            opacity: 0.95,
            maxWidth: 380,
            margin: 0,
            textShadow: "0 1px 8px rgba(0,0,0,0.7)",
          }}
        >
          {scene.body}
        </p>
      </div>
    </div>
  );
}

function CakeFinale() {
  const [blown, setBlown] = useState(false);
  const [showConfetti, setShowConfetti] = useState(true);
  const [showPhoto, setShowPhoto] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 3500);
    return () => clearTimeout(t);
  }, []);

  const handleBlow = () => {
    setBlown(true);
    setShowConfetti(true);
    setTimeout(() => setShowPhoto(true), 350);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        textAlign: "center",
        padding: "0 20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <PhotoBackdrop src="/images/school.jpg" keyProp="finale" />
      <ConfettiBurst active={showConfetti} />

      {showPhoto && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "photoZoomIn 0.6s cubic-bezier(0.2,0.8,0.2,1) both",
          }}
        >
          <div
            style={{
              width: 190,
              height: 190,
              borderRadius: "50%",
              overflow: "hidden",
              border: `4px solid ${COLORS.gold}`,
              boxShadow: "0 0 40px rgba(244,201,93,0.6)",
            }}
          >
            <img
              src="/images/saree1.jpg"
              alt={NAME}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      )}

      <div style={{ position: "relative", zIndex: 3, opacity: showPhoto ? 0.15 : 1, transition: "opacity 0.5s ease" }}>
        <p style={{ color: COLORS.lavender, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", margin: 0, opacity: 0.8 }}>
          Final scene
        </p>
        <h1
          style={{
            color: COLORS.gold,
            fontSize: 30,
            fontWeight: 700,
            margin: "10px 0 0",
            letterSpacing: 1,
            textShadow: "0 0 20px rgba(244,201,93,0.35)",
          }}
        >
          Happy Birthday, {NAME}!
        </h1>
        <p style={{ color: COLORS.cream, marginTop: 12, fontSize: 15, opacity: 0.88, maxWidth: 360, lineHeight: 1.6 }}>
          Chahe kitni bhi ladai ho, kitna bhi "Chor Insaan" bola ho — tu meri sabse badi dushman aur sabse strong support hai.
          Yehi drama chalta rahe, aur tu hamesha khush rahe aur mujhe bhi rahne de.
        </p>

        <div onClick={handleBlow} style={{ marginTop: 30, cursor: blown ? "default" : "pointer", userSelect: "none" }}>
          <div style={{ position: "relative", width: 100, margin: "0 auto" }}>
            <div
              style={{
                width: 10,
                height: blown ? 0 : 22,
                background: blown ? "transparent" : "#FFD98A",
                margin: "0 auto",
                borderRadius: "4px 4px 0 0",
                opacity: blown ? 0 : 1,
                transition: "all 0.4s ease",
                boxShadow: blown ? "none" : "0 0 12px 4px rgba(255,217,138,0.6)",
              }}
            />
            <div style={{ width: 14, height: 30, background: COLORS.pink, margin: "0 auto", borderRadius: "3px" }} />
            <div
              style={{
                width: 130,
                height: 40,
                background: COLORS.gold,
                borderRadius: "10px 10px 4px 4px",
                margin: "0 auto",
                position: "relative",
                top: -2,
              }}
            />
            <div style={{ width: 150, height: 24, background: COLORS.lavender, borderRadius: 6, margin: "0 auto" }} />
          </div>
          <p style={{ color: COLORS.cream, fontSize: 12, opacity: 0.6, marginTop: 12 }}>
            {blown ? "Wish poori ho, hamesha!" : "Candle blow karne ke liye tap kar"}
          </p>
        </div>
      </div>
    </div>
  );
}

function useBirthdayMusic() {
  const [musicOn, setMusicOn] = useState(false);
  const synthRef = useRef(null);
  const seqRef = useRef(null);

  const toggle = useCallback(async () => {
    if (!musicOn) {
      await Tone.start();
      const synth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: "triangle" },
        envelope: { attack: 0.02, decay: 0.15, sustain: 0.25, release: 0.5 },
        volume: -14,
      }).toDestination();
      const seq = new Tone.Sequence(
        (time, note) => {
          if (note) synth.triggerAttackRelease(note, "8n", time);
        },
        MELODY,
        "8n"
      );
      Tone.Transport.bpm.value = 104;
      synthRef.current = synth;
      seqRef.current = seq;
      seq.start(0);
      seq.loop = true;
      Tone.Transport.start();
      setMusicOn(true);
    } else {
      Tone.Transport.stop();
      seqRef.current?.dispose();
      synthRef.current?.dispose();
      setMusicOn(false);
    }
  }, [musicOn]);

  useEffect(() => {
    return () => {
      Tone.Transport.stop();
      seqRef.current?.dispose();
      synthRef.current?.dispose();
    };
  }, []);

  return { musicOn, toggle };
}

const WISHES = [
  "Happy Birthday Priyanshu! Tu jitni chidhati hai, utna hi maja aata hai chidane me (pls gali dena sikh jldi)",
  'Aaj ke din bas itna: tera har wish poora ho, (dil par pathar rakhkr ye baat bolna pad raha hai)',
  "Tera bhai hamesha ek call door hai(lekin kabhi krna nhi private life bhi kuch hoti hai apni) — chahe kitni bhi ladai ho. Happy Birthday!",
  "Tere jaisi bestfriend-cum-dushman milna rare hai. Khush reh, hamesha aise hi.",
  "Naya saal, naye boyfriend-jokes, purani wahi masti. Happy Birthday",
  "Tu chudail ho ya nahi, ho ya nhi ye kya hota hai tu chudail hai aur hamesha rahegi. Happy Birthday!",
];

function FloatingPhoto({ src, style, tiltDir = 1, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        position: "absolute",
        zIndex: 25,
        cursor: "pointer",
        ...style,
        animation: `float${tiltDir > 0 ? "A" : "B"} ${5.5 + Math.random()}s ease-in-out infinite`,
      }}
    >
      <div
        style={{
          width: 74,
          height: 90,
          background: COLORS.cream,
          borderRadius: 6,
          padding: "6px 6px 14px",
          boxShadow: "0 10px 24px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)",
          transform: `rotate(${tiltDir * 7}deg)`,
        }}
      >
        <div style={{ width: "100%", height: "100%", borderRadius: 3, overflow: "hidden" }}>
          <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
    </div>
  );
}

function WishModal({ wish, onClose }) {
  if (!wish) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(10,6,18,0.78)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        animation: "fadeIn 0.25s ease both",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: `linear-gradient(160deg, ${COLORS.bg2}, ${COLORS.bg})`,
          border: `1px solid ${COLORS.gold}55`,
          borderRadius: 16,
          padding: "28px 24px",
          maxWidth: 320,
          textAlign: "center",
          boxShadow: "0 0 40px rgba(244,201,93,0.25)",
          animation: "photoZoomIn 0.35s ease both",
        }}
      >
        <p style={{ fontSize: 26, margin: "0 0 10px" }}>🎂</p>
        <p style={{ color: COLORS.cream, fontSize: 15, lineHeight: 1.7, margin: 0 }}>{wish}</p>
        <button
          onClick={onClose}
          style={{
            marginTop: 20,
            background: "rgba(255,255,255,0.1)",
            border: `1px solid ${COLORS.gold}55`,
            color: COLORS.gold,
            borderRadius: 10,
            padding: "8px 20px",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Band kar
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [stage, setStage] = useState(0); // 0 = title, 1..4 = scenes, 5 = finale
  const { musicOn, toggle } = useBirthdayMusic();
  const [wish, setWish] = useState(null);

  const showRandomWish = () => {
    const pick = WISHES[Math.floor(Math.random() * WISHES.length)];
    setWish(pick);
  };

  const totalStages = 1 + SCENES.length + 1; // title + scenes + finale
  const isAutoStage = stage >= 1 && stage <= SCENES.length;
  const isFinale = stage === totalStages - 1;

  const goNext = () => setStage((s) => Math.min(s + 1, totalStages - 1));
  const goBack = () => setStage((s) => Math.max(0, s - 1));

  const navBtnStyle = (disabled) => ({
    flex: 1,
    minHeight: 48,
    borderRadius: 12,
    border: `1px solid rgba(253,246,236,${disabled ? 0.08 : 0.25})`,
    background: disabled ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.1)",
    color: disabled ? "rgba(253,246,236,0.3)" : COLORS.cream,
    fontSize: 15,
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    cursor: disabled ? "default" : "pointer",
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    backdropFilter: "blur(6px)",
  });

  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 480, margin: "0 auto" }}>
      <FloatingPhoto
        src="/images/school.jpg"
        tiltDir={-1}
        style={{ top: -30, left: -28 }}
        onClick={showRandomWish}
      />
      <FloatingPhoto
        src="/images/mall.jpg"
        tiltDir={1}
        style={{ top: -34, right: -26 }}
        onClick={showRandomWish}
      />
      <FloatingPhoto
        src="/images/saree1.jpg"
        tiltDir={1}
        style={{ bottom: -32, left: -24 }}
        onClick={showRandomWish}
      />
      <FloatingPhoto
        src="/images/saree2.jpg"
        tiltDir={-1}
        style={{ bottom: -28, right: -30 }}
        onClick={showRandomWish}
      />

      <WishModal wish={wish} onClose={() => setWish(null)} />

      <div
        style={{
          position: "relative",
          width: "100%",
          minHeight: 480,
          background: `radial-gradient(circle at 50% 15%, ${COLORS.bg2}, ${COLORS.bg})`,
          borderRadius: 16,
          overflow: "hidden",
          fontFamily: "'Poppins', 'Segoe UI', sans-serif",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      >
      <style>{`
        @keyframes twinkle { 0%, 100% { opacity: 0.2; } 50% { opacity: 0.9; } }
        @keyframes fall { to { transform: translateY(540px) rotate(360deg); opacity: 0; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes growLine { from { width: 0; } to { width: 46px; } }
        @keyframes kenburns {
          0% { transform: scale(1) translate(0, 0); }
          100% { transform: scale(1.15) translate(-1.5%, -1.5%); }
        }
        @keyframes photoZoomIn {
          0% { opacity: 0; transform: scale(0.4) rotate(-8deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes floatA {
          0%, 100% { transform: translateY(0) rotateY(0deg); }
          50% { transform: translateY(-14px) rotateY(14deg); }
        }
        @keyframes floatB {
          0%, 100% { transform: translateY(0) rotateY(0deg); }
          50% { transform: translateY(14px) rotateY(-14deg); }
        }
      `}</style>
      <Stars />

      <button
        onClick={toggle}
        style={{
          position: "absolute",
          top: 14,
          right: 14,
          zIndex: 40,
          width: 34,
          height: 34,
          borderRadius: "50%",
          border: "1px solid rgba(253,246,236,0.25)",
          background: "rgba(0,0,0,0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
        aria-label={musicOn ? "Music off kar" : "Music on kar"}
      >
        {musicOn ? (
          <Volume2 size={16} color={COLORS.cream} />
        ) : (
          <VolumeX size={16} color={COLORS.cream} />
        )}
      </button>

      <div style={{ position: "relative", zIndex: 5, height: 420, flexShrink: 0 }}>
        {stage === 0 && <TitleCard />}
        {isAutoStage && <SceneView scene={SCENES[stage - 1]} index={stage - 1} total={SCENES.length} />}
        {isFinale && <CakeFinale />}
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 15,
          display: "flex",
          gap: 10,
          padding: "0 16px 16px",
        }}
      >
        <button onClick={goBack} disabled={stage === 0} style={navBtnStyle(stage === 0)}>
          <ChevronLeft size={18} />
          Back
        </button>
        {!isFinale && (
          <button onClick={goNext} style={navBtnStyle(false)}>
            Next
            <ChevronRight size={18} />
          </button>
        )}
      </div>
      </div>
    </div>
  );
}
