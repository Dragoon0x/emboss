"use client";

import * as React from "react";

export interface UsePressOptions {
  /** When true, press state never activates. */
  disabled?: boolean;
}

/**
 * Tracks physical press state with pointer and keyboard parity. Spread the
 * returned `pressProps` onto an interactive element and style its depth with
 * the `data-pressed:` variant. Release is cancel-safe: pointer-up anywhere,
 * pointer-cancel, key-up, and blur all restore the resting state.
 *
 * @example
 * const { pressProps } = usePress();
 * return <button {...pressProps} className="data-pressed:shadow-flush" />;
 */
export function usePress(options: UsePressOptions = {}) {
  const { disabled = false } = options;
  const [pressed, setPressed] = React.useState(false);

  React.useEffect(() => {
    if (!pressed) return;
    const release = () => {
      setPressed(false);
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, [pressed]);

  const onPointerDown = React.useCallback((event: React.PointerEvent) => {
    if (event.button === 0) setPressed(true);
  }, []);

  const onKeyDown = React.useCallback((event: React.KeyboardEvent) => {
    if (event.repeat) return;
    if (event.key === " " || event.key === "Enter") setPressed(true);
  }, []);

  const onKeyUp = React.useCallback((event: React.KeyboardEvent) => {
    if (event.key === " " || event.key === "Enter") setPressed(false);
  }, []);

  const onBlur = React.useCallback(() => {
    setPressed(false);
  }, []);

  const active = pressed && !disabled;

  return {
    /** Whether the element is physically held down. */
    pressed: active,
    /** Handlers plus the `data-pressed` attribute, ready to merge onto the element. */
    pressProps: {
      "data-pressed": active ? "" : undefined,
      onPointerDown: disabled ? undefined : onPointerDown,
      onKeyDown: disabled ? undefined : onKeyDown,
      onKeyUp: disabled ? undefined : onKeyUp,
      onBlur: disabled ? undefined : onBlur,
    },
  };
}
