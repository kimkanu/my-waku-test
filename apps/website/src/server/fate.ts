import { createFateServer, createFateFetchHandler } from "@nkzw/fate/server";
import { createDrizzleSourceAdapter } from "@nkzw/fate/server/drizzle";
import { createDb, type Database } from "../db";
import * as schema from "../db/schema";
import { Root, userDataView } from "./views";

export { Root } from "./views";
export type { Users as users, Posts as posts } from "./views";

type Context = {
  db: Database;
  request: Request;
  sessionUser: { id: string };
};

const sources = createDrizzleSourceAdapter<Context>({
  db: (ctx) => ctx.db,
  schema,
  views: Root,
});

export const fate = createFateServer({
  context: async ({ request }): Promise<Context> => {
    // The D1 binding is provided by the Cloudflare runtime. We import it
    // lazily (not as a top-level `import`) so the fate Vite plugin can still
    // load this module in plain Node when it generates the typed client —
    // `cloudflare:workers` only resolves inside the worker runtime.
    const { env } = await import("cloudflare:workers");
    return {
      db: createDb(env.DB),
      request,
      sessionUser: { id: "1" },
    };
  },
  queries: {
    viewer: {
      resolve: ({ ctx, select }: { ctx: Context; select: Array<string> }) =>
        sources.resolveById({
          ctx,
          id: ctx.sessionUser.id,
          input: { select },
          view: userDataView,
        }),
    },
  },
  roots: Root,
  sources,
});

export const handler = createFateFetchHandler(fate);
