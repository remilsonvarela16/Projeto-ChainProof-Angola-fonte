import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  documents: router({
    stats: protectedProcedure.query(({ ctx }) =>
      db.getDocumentStats(ctx.user?.id)
    ),
    recent: protectedProcedure.query(({ ctx }) =>
      db.getRecentDocuments(10, ctx.user?.id)
    ),
    byId: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => db.getDocumentById(input.id)),
    search: protectedProcedure
      .input(z.object({ term: z.string(), limit: z.number().optional() }))
      .query(({ input, ctx }) =>
        db.searchDocuments(input.term, ctx.user?.id, input.limit)
      ),
  }),
  activity: router({
    recent: protectedProcedure
      .input(z.object({ limit: z.number().optional() }))
      .query(({ input, ctx }) =>
        db.getRecentActivity(input.limit, ctx.user?.id)
      ),
  }),
});

export type AppRouter = typeof appRouter;
