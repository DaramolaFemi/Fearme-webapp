import { useEffect, useRef, useState } from "react";

type Score = {
  notes: number[];
  interval: number;
  attack: number;
  wind?: number;
  shimmer?: number;
};

// Frequencies in Hz. Zeros leave rests between phrases.
const scores: Record<string, Score> = {
  "the-boy-who-writes": {
    notes: [392, 587.33, 0, 880, 659.25, 0, 493.88, 0],
    interval: 2.6,
    attack: 0.32,
    shimmer: 3,
  },
  "love-letters-to-grief": {
    notes: [220, 196, 164.81, 0, 146.83, 174.61, 164.81, 0],
    interval: 4.6,
    attack: 2.1,
  },
  "bones-and-flowers": {
    notes: [293.66, 0, 587.33, 0, 440, 0, 0],
    interval: 3.1,
    attack: 1.8,
    wind: 950,
  },
  dreams: {
    notes: [261.63, 392, 493.88, 329.63, 587.33, 392, 0],
    interval: 3.4,
    attack: 2.7,
    shimmer: 1.006,
  },
  "how-to-keep-a-woman": {
    notes: [185, 0, 207.65, 164.81, 0, 0, 185, 138.59, 0, 0, 0],
    interval: 3.2,
    attack: 1.7,
    shimmer: 2.005,
  },
  "he-took-the-one-i-wed": {
    notes: [146.83, 220, 261.63, 0, 196, 174.61, 0],
    interval: 4,
    attack: 1.5,
    wind: 340,
  },
  "good-mourning": {
    notes: [246.94, 293.66, 369.99, 0, 329.63, 440, 0],
    interval: 3.8,
    attack: 1,
    shimmer: 2,
  },
  "a-graveyard-for-lovers": {
    notes: [130.81, 196, 155.56, 0, 233.08, 196, 0],
    interval: 5,
    attack: 2.8,
    wind: 520,
  },
  "a-minutes-silence": {
    notes: [329.63, 0, 0, 0, 246.94, 0, 0, 0],
    interval: 7.5,
    attack: 0.65,
    shimmer: 2.01,
  },
};

function playScore(ctx: AudioContext, score: Score) {
  const output = ctx.createGain();
  output.gain.value = 0.034;
  output.connect(ctx.destination);
  if (score.wind) {
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate);
    const noise = buffer.getChannelData(0);
    for (let i = 0; i < noise.length; i++) noise[i] = Math.random() * 2 - 1;
    const air = ctx.createBufferSource();
    air.buffer = buffer;
    air.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = score.wind;
    const swell = ctx.createOscillator();
    swell.frequency.value = 0.095;
    const depth = ctx.createGain();
    depth.gain.value = score.wind * 0.48;
    swell.connect(depth).connect(filter.frequency);
    air.connect(filter).connect(output);
    swell.start();
    air.start();
  }
  let index = 0;
  let next = ctx.currentTime + 0.1;
  function schedule() {
    if (ctx.state !== "running") return;
    next = Math.max(next, ctx.currentTime);
    while (next < ctx.currentTime + 2) {
      const hz = score.notes[index++ % score.notes.length];
      if (hz) {
        const end = next + score.attack + 6;
        for (const ratio of [1, score.shimmer ?? 2]) {
          const tone = ctx.createOscillator();
          tone.frequency.value = hz * ratio;
          const envelope = ctx.createGain();
          envelope.gain.setValueAtTime(0, next);
          envelope.gain.linearRampToValueAtTime(
            ratio === 1
              ? Math.min(1, 320 / hz)
              : score.shimmer === 1.006
                ? 0.38
                : 0.08,
            next + score.attack,
          );
          envelope.gain.exponentialRampToValueAtTime(0.0001, end);
          tone.connect(envelope).connect(output);
          tone.start(next);
          tone.stop(end);
        }
      }
      next += score.interval;
    }
  }
  const timer = window.setInterval(schedule, 500);
  ctx.addEventListener("statechange", schedule);
  schedule();
  return () => {
    clearInterval(timer);
    ctx.removeEventListener("statechange", schedule);
  };
}

export default function PoemSound({
  slug,
  explicitOnly = false,
}: {
  slug: string;
  explicitOnly?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const toggle = useRef<() => void>(() => {});
  useEffect(() => {
    if (!window.AudioContext || !scores[slug]) return;
    let muted = explicitOnly;
    function preference() {
      if (explicitOnly) return;
      try {
        muted = localStorage.getItem("poem-muted") === "true";
      } catch {
        /* Keep the in-page preference. */
      }
    }
    preference();
    let ctx: AudioContext | undefined;
    let stop: (() => void) | undefined;
    function sync() {
      setPlaying(ctx?.state === "running");
    }
    function start() {
      if (muted || document.hidden) return;
      if (!ctx) {
        try {
          ctx = new AudioContext();
        } catch {
          return;
        }
        ctx.onstatechange = sync;
        stop = playScore(ctx, scores[slug]);
      }
      if (ctx.state !== "running") void ctx.resume().catch(sync);
      sync();
    }
    function pause() {
      if (ctx) void ctx.suspend().catch(sync);
    }
    function visibility() {
      preference();
      if (document.hidden || muted) pause();
      else start();
    }
    function unlock(e: Event) {
      if (explicitOnly) return;
      if (
        ctx?.state !== "running" &&
        !(e.target as Element)?.closest?.("button,a")
      )
        start();
    }
    toggle.current = () => {
      muted = explicitOnly ? !muted : ctx?.state === "running";
      try {
        if (!explicitOnly) localStorage.setItem("poem-muted", String(muted));
      } catch {
        /* Storage unavailable. */
      }
      if (muted) pause();
      else start();
    };
    start();
    document.addEventListener("click", unlock);
    document.addEventListener("keydown", unlock);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", pause);
    window.addEventListener("pageshow", visibility);
    return () => {
      document.removeEventListener("click", unlock);
      document.removeEventListener("keydown", unlock);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", pause);
      window.removeEventListener("pageshow", visibility);
      stop?.();
      if (ctx) {
        ctx.onstatechange = null;
        void ctx.close();
      }
    };
  }, [slug, explicitOnly]);
  return (
    <button
      className="poem-sound"
      aria-label="Poem sound"
      aria-pressed={playing}
      onClick={() => toggle.current()}
    >
      <i aria-hidden="true" /> Sound {playing ? "on" : "off"}
    </button>
  );
}
