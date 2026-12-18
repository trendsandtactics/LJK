import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
const pageRoutes = [
  "/",
  "/about-us",
  "/ideology",
  "/leadership",
  "/mission-vision",
  "/activities",
  "/join-it-wing",
  "/digital-connect",
] as const;

describe("App routing", () => {
  it.each(pageRoutes)("matches the page at %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(path);
    expect(matches).toHaveLength(2);
  });
});
