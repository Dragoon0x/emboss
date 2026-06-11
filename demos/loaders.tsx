"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/**
 * Demo id → lazily loaded component. Every demo is its own chunk, so the
 * docs and gallery pay only for what scrolls into view. Ids are
 * `<slug>/<demoId>` and are cross-checked against the manifest by CI.
 */
export const demoComponents: Record<string, ComponentType> = {
  "button/hero": dynamic(() => import("./button/hero")),
  "button/sizes": dynamic(() => import("./button/sizes")),
  "button/with-icon": dynamic(() => import("./button/with-icon")),
  "button/as-link": dynamic(() => import("./button/as-link")),
  "kbd/hero": dynamic(() => import("./kbd/hero")),
  "card/hero": dynamic(() => import("./card/hero")),
  "card/well": dynamic(() => import("./card/well")),
  "input/hero": dynamic(() => import("./input/hero")),
  "input/invalid": dynamic(() => import("./input/invalid")),
  "input/disabled": dynamic(() => import("./input/disabled")),
  "switch/hero": dynamic(() => import("./switch/hero")),
  "switch/labelled": dynamic(() => import("./switch/labelled")),
  "switch/disabled": dynamic(() => import("./switch/disabled")),
  "tabs/hero": dynamic(() => import("./tabs/hero")),
  "textarea/hero": dynamic(() => import("./textarea/hero")),
  "checkbox/hero": dynamic(() => import("./checkbox/hero")),
  "radio-group/hero": dynamic(() => import("./radio-group/hero")),
  "select/hero": dynamic(() => import("./select/hero")),
  "slider/hero": dynamic(() => import("./slider/hero")),
  "input-otp/hero": dynamic(() => import("./input-otp/hero")),
  "tooltip/hero": dynamic(() => import("./tooltip/hero")),
  "popover/hero": dynamic(() => import("./popover/hero")),
  "dialog/hero": dynamic(() => import("./dialog/hero")),
  "sheet/hero": dynamic(() => import("./sheet/hero")),
  "dropdown-menu/hero": dynamic(() => import("./dropdown-menu/hero")),
  "toast/hero": dynamic(() => import("./toast/hero")),
  "command/hero": dynamic(() => import("./command/hero")),
  "badge/hero": dynamic(() => import("./badge/hero")),
  "separator/hero": dynamic(() => import("./separator/hero")),
  "skeleton/hero": dynamic(() => import("./skeleton/hero")),
  "table/hero": dynamic(() => import("./table/hero")),
  "accordion/hero": dynamic(() => import("./accordion/hero")),
  "avatar/hero": dynamic(() => import("./avatar/hero")),
  "breadcrumb/hero": dynamic(() => import("./breadcrumb/hero")),
  "pagination/hero": dynamic(() => import("./pagination/hero")),
  "segmented-control/hero": dynamic(() => import("./segmented-control/hero")),
  "progress/hero": dynamic(() => import("./progress/hero")),
  "stepper/hero": dynamic(() => import("./stepper/hero")),
  "knob/hero": dynamic(() => import("./knob/hero")),
  "knob/channel-strip": dynamic(() => import("./knob/channel-strip")),
  "meter/hero": dynamic(() => import("./meter/hero")),
  "chat-message/hero": dynamic(() => import("./chat-message/hero")),
  "thinking-indicator/hero": dynamic(() => import("./thinking-indicator/hero")),
  "streaming-text/hero": dynamic(() => import("./streaming-text/hero")),
};
