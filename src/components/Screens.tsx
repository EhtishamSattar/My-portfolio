import type { Project } from "@/data/profile";

function AmazeScreen() {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-emerald-950 to-black px-4 pt-12 text-white">
      <p className="text-[10px] uppercase tracking-widest text-emerald-300/80">Good morning</p>
      <p className="text-lg font-semibold">Your health today</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          ["Heart rate", "72", "bpm"],
          ["Sleep", "7.4", "hrs"],
          ["Steps", "8,210", ""],
          ["SpO₂", "98", "%"],
        ].map(([k, v, u]) => (
          <div key={k} className="rounded-2xl bg-white/10 p-2.5">
            <p className="text-[9px] text-white/60">{k}</p>
            <p className="text-base font-semibold">
              {v}
              <span className="ml-0.5 text-[9px] text-white/50">{u}</span>
            </p>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 200 50" className="mt-3 w-full">
        <path d="M0 30 L40 30 L50 10 L60 45 L70 25 L110 25 L120 5 L130 40 L140 28 L200 28" fill="none" stroke="#34d399" strokeWidth="2" />
      </svg>
      <div className="mt-3 flex items-center gap-2 rounded-2xl bg-emerald-400/15 p-2.5">
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-emerald-300 to-teal-500" />
        <div className="flex-1">
          <p className="text-[10px] font-medium">Dr. Carter · Video visit</p>
          <p className="text-[9px] text-white/60">Today, 3:30 PM</p>
        </div>
        <span className="rounded-full bg-emerald-400 px-2 py-1 text-[9px] font-semibold text-black">Join</span>
      </div>
      <div className="mt-auto mb-3 flex justify-around rounded-2xl bg-white/5 py-2 text-[9px] text-white/60">
        <span className="text-emerald-300">Home</span><span>Visits</span><span>Chat</span><span>Profile</span>
      </div>
    </div>
  );
}

function OrbScreen() {
  const colors = ["#f472b6", "#a78bfa", "#60a5fa", "#facc15", "#34d399"];
  return (
    <div className="relative h-full bg-gradient-to-b from-indigo-950 via-violet-950 to-black pt-11">
      <div className="flex justify-between px-4 text-[10px] font-semibold text-white">
        <span>LEVEL 12</span>
        <span>★ 4,820</span>
      </div>
      <div className="mt-3 flex flex-col items-center gap-[3px]">
        {Array.from({ length: 7 }).map((_, r) => (
          <div key={r} className="flex gap-[3px]" style={{ marginLeft: r % 2 ? 13 : 0 }}>
            {Array.from({ length: 8 }).map((_, c) => (
              <span
                key={c}
                className="h-[23px] w-[23px] rounded-full shadow-inner"
                style={{
                  background: `radial-gradient(circle at 30% 30%, #fff8, ${colors[(r * 3 + c * 7) % 5]})`,
                  opacity: r > 4 && c % 3 === 0 ? 0 : 1,
                }}
              />
            ))}
          </div>
        ))}
      </div>
      <svg className="absolute bottom-24 left-1/2 -translate-x-1/2" width="100" height="120">
        <line x1="50" y1="120" x2="20" y2="0" stroke="white" strokeOpacity="0.5" strokeDasharray="4 5" strokeWidth="2" />
      </svg>
      <span
        className="float absolute bottom-14 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(circle at 30% 30%, #fff, #f472b6)" }}
      />
      <p className="absolute bottom-4 w-full text-center text-[9px] text-white/50">Tap to aim · Release to shoot</p>
    </div>
  );
}

function LinguaScreen() {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-blue-950 to-black px-4 pt-12 text-white">
      <p className="text-lg font-semibold">LinguaGo</p>
      <div className="mt-2 flex items-center justify-between rounded-full bg-white/10 px-3 py-1.5 text-[10px]">
        <span>English</span>
        <span className="text-blue-300">⇄</span>
        <span>Español</span>
      </div>
      <div className="mt-4 space-y-2 text-[11px]">
        <div className="ml-auto w-4/5 rounded-2xl rounded-br-sm bg-blue-500 p-2.5">Where is the nearest train station?</div>
        <div className="w-4/5 rounded-2xl rounded-bl-sm bg-white/10 p-2.5">¿Dónde está la estación de tren más cercana?</div>
        <div className="ml-auto w-3/5 rounded-2xl rounded-br-sm bg-blue-500 p-2.5">Thank you so much!</div>
        <div className="w-3/5 rounded-2xl rounded-bl-sm bg-white/10 p-2.5">¡Muchas gracias!</div>
      </div>
      <div className="mt-auto mb-5 flex items-center justify-center gap-5">
        <span className="h-9 w-9 rounded-full bg-white/10" />
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-500 shadow-[0_0_30px_#3b82f6]">
          <span className="h-5 w-2.5 rounded-full bg-white" />
        </span>
        <span className="h-9 w-9 rounded-full bg-white/10" />
      </div>
    </div>
  );
}

function FoodScreen() {
  const rings = [
    ["Protein", 0.72, "#fb923c"],
    ["Carbs", 0.55, "#facc15"],
    ["Fat", 0.38, "#f472b6"],
  ] as const;
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-orange-950 to-black px-4 pt-12 text-white">
      <p className="text-lg font-semibold">FoodIntel</p>
      <p className="text-[10px] text-white/60">Avocado toast · 1 serving</p>
      <div className="mx-auto mt-3 flex h-24 w-24 items-center justify-center rounded-full border-[6px] border-orange-400/80">
        <div className="text-center">
          <p className="text-xl font-bold">412</p>
          <p className="text-[9px] text-white/60">kcal</p>
        </div>
      </div>
      <div className="mt-4 space-y-2.5">
        {rings.map(([k, v, c]) => (
          <div key={k}>
            <div className="flex justify-between text-[10px]">
              <span>{k}</span>
              <span className="text-white/60">{Math.round(v * 100)}%</span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-white/10">
              <div className="h-full rounded-full" style={{ width: `${v * 100}%`, background: c }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-2xl bg-white/10 p-2.5 text-[10px]">
        <span className="text-orange-300">Insight · </span>High in healthy fats and fibre. Good pre-workout choice.
      </div>
    </div>
  );
}

export function Screen({ id }: { id: Project["id"] }) {
  switch (id) {
    case "amaze":
      return <AmazeScreen />;
    case "orbpop":
      return <OrbScreen />;
    case "linguago":
      return <LinguaScreen />;
    case "foodintel":
      return <FoodScreen />;
  }
}
