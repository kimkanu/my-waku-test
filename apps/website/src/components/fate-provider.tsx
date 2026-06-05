"use client";

import { type ReactNode, useEffect, useState } from "react";
import { FateClient } from "react-fate";
import { createFateClient } from "react-fate/client";

const fate = createFateClient({
  url: "/fate",
});

export const FateProvider = ({ children }: { children: ReactNode }) => {
  // The viewer is per-user data fetched from `/api/fate` in the browser. Gate
  // the subtree to client rendering so fate does not issue the request during
  // server-side (static) rendering, where a relative URL cannot be resolved.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return <FateClient client={fate}>{mounted ? children : null}</FateClient>;
};
