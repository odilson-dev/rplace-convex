import { mutation, query } from "./_generated/server";

const CANVAS_ID = "canvas_main";
const CANVAS_SIZE = 50;
const CANVAS_COLOR = "#000000";

export const getCanvas = query({
  args: {},
  handler: async (ctx) => {
    const canvas = await ctx.db.query("canvas").first();
    if (!canvas) {
      return null;
    }
    return canvas;
  },
});

export const ensureCanvas = mutation({
  args: {},
  handler: async (ctx) => {
    const canvas = await ctx.db.query("canvas").first();
    if (!canvas) {
      const pixels = Array(CANVAS_SIZE * CANVAS_SIZE).fill(CANVAS_COLOR);
      await ctx.db.insert("canvas", {
        id: CANVAS_ID,
        pixels,
        updatedAt: Date.now(),
      });
    }
    return canvas;
  },
});
