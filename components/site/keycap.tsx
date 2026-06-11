"use client";

import { Volume2, VolumeX } from "lucide-react";
import * as React from "react";
import { usePress } from "@/registry/emboss/hooks/use-press";
import { Button } from "@/registry/emboss/ui/button";
import { cn } from "@/lib/utils";

const LEGENDS = ["E", "↵", "⌘", "◆"] as const;
const SOUND_KEY = "emboss-sound";

/** A short synthesized key thock — filtered noise over a low sine, no asset. */
function playThock(context: AudioContext) {
  const now = context.currentTime;

  const length = Math.floor(context.sampleRate * 0.04);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2;
  }
  const noise = context.createBufferSource();
  noise.buffer = buffer;
  const noiseFilter = context.createBiquadFilter();
  noiseFilter.type = "lowpass";
  noiseFilter.frequency.value = 1800;
  const noiseGain = context.createGain();
  noiseGain.gain.setValueAtTime(0.25, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
  noise.connect(noiseFilter).connect(noiseGain).connect(context.destination);

  const tone = context.createOscillator();
  tone.type = "sine";
  tone.frequency.setValueAtTime(110, now);
  tone.frequency.exponentialRampToValueAtTime(70, now + 0.07);
  const toneGain = context.createGain();
  toneGain.gain.setValueAtTime(0.4, now);
  toneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  tone.connect(toneGain).connect(context.destination);

  noise.start(now);
  tone.start(now);
  tone.stop(now + 0.1);
}

/**
 * The hero centerpiece: a giant keycap that physically depresses. While the
 * hero is on screen, the visitor's real Enter key presses it too, and a
 * live mono readout narrates the state machine.
 */
export function Keycap() {
  const { pressed, pressProps } = usePress();
  const [presses, setPresses] = React.useState(0);
  const [hovered, setHovered] = React.useState(false);
  const [soundOn, setSoundOn] = React.useState(false);
  const audioRef = React.useRef<AudioContext | null>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const inViewRef = React.useRef(true);
  const wasPressed = React.useRef(false);

  React.useEffect(() => {
    try {
      // One-time post-mount sync with persisted preference; a lazy
      // initializer would read storage during SSR-mismatched render.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSoundOn(localStorage.getItem(SOUND_KEY) === "on");
    } catch {
      // Storage may be unavailable.
    }
  }, []);

  // Mirror the physical keyboard: Enter presses the cap while the hero is
  // visible and nothing else has focus.
  React.useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const observer = new IntersectionObserver((entries) => {
      inViewRef.current = entries.some((entry) => entry.isIntersecting);
    });
    observer.observe(button);

    const isIdleTarget = () => {
      const active = document.activeElement;
      return !active || active === document.body || active.tagName === "MAIN";
    };

    const onKeyDown = (event: KeyboardEvent) => {
      // Synthetic re-dispatches must not re-enter, and a focused keycap
      // already handles Enter natively.
      if (!event.isTrusted) return;
      if (event.key !== "Enter" || event.repeat) return;
      if (!inViewRef.current || !isIdleTarget()) return;
      buttonRef.current?.focus();
      buttonRef.current?.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Count completed presses and play the thock on the downstroke.
  React.useEffect(() => {
    if (pressed && !wasPressed.current) {
      setPresses((count) => count + 1);
      if ("vibrate" in navigator) navigator.vibrate(8);
      if (soundOn) {
        audioRef.current ??= new AudioContext();
        playThock(audioRef.current);
      }
    }
    wasPressed.current = pressed;
  }, [pressed, soundOn]);

  const legend = LEGENDS[Math.floor(presses / 10) % LEGENDS.length];
  const state = pressed ? "pressed" : hovered ? "hover" : "rest";
  const depth = pressed ? "flush" : hovered ? "emboss-2" : "emboss-1";

  return (
    <div className="flex flex-col items-center gap-6">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Press the keycap"
        {...pressProps}
        onPointerEnter={() => {
          setHovered(true);
        }}
        onPointerLeave={() => {
          setHovered(false);
        }}
        className={cn(
          "flex size-36 cursor-pointer items-center justify-center rounded-xl bg-surface-2 font-semibold text-ink focus-ring select-none sm:size-44",
          "transition-[box-shadow,translate] duration-(--duration-release) ease-(--ease-release)",
          "shadow-emboss-2 hover:shadow-emboss-3",
          "data-pressed:translate-[calc(var(--away-x)*3px)_calc(var(--away-y)*3px)] data-pressed:shadow-flush data-pressed:duration-(--duration-press) data-pressed:ease-(--ease-press)",
        )}
      >
        <span aria-hidden className="text-6xl text-engraved sm:text-7xl">
          {legend}
        </span>
      </button>

      <div className="flex items-center gap-3">
        <p
          aria-hidden
          className="tracking-label w-56 font-mono text-label text-ink-faint uppercase tabular-nums"
        >
          state: {state}
          <br />
          depth: {depth}
          <br />
          presses: {presses}
        </p>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-pressed={soundOn}
          aria-label={soundOn ? "Disable key sound" : "Enable key sound"}
          onClick={() => {
            setSoundOn((on) => {
              const next = !on;
              try {
                localStorage.setItem(SOUND_KEY, next ? "on" : "off");
              } catch {
                // Storage may be unavailable.
              }
              return next;
            });
          }}
        >
          {soundOn ? <Volume2 /> : <VolumeX />}
        </Button>
      </div>
    </div>
  );
}
