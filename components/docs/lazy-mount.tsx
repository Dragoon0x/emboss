"use client";

import * as React from "react";

/**
 * Defers mounting children until the wrapper nears the viewport, holding
 * the reserved height in the meantime so layout never shifts.
 */
export function LazyMount({
  children,
  minHeight,
}: {
  children: React.ReactNode;
  minHeight?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node || visible) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, [visible]);

  return (
    <div ref={ref} style={visible ? undefined : { minHeight }}>
      {visible ? children : null}
    </div>
  );
}
