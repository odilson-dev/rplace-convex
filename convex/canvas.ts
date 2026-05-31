import { v } from "convex/values";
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
      const id = await ctx.db.insert("canvas", {
        id: CANVAS_ID,
        pixels,
        updatedAt: Date.now(),
      });
      return await ctx.db.get("canvas", id);
    }
    return canvas;
  },
});

export const paintPixel = mutation({
  args: {
    index: v.number(),
    color: v.string(),
  },
  handler: async (ctx, args) => {
    const canvas = await ctx.db.query("canvas").first();
    if (!canvas) {
      throw new Error("Canvas not found");
    }
    const pixels = [...canvas.pixels];
    if (args.index < 0 || args.index >= pixels.length) {
      throw new Error("Index out of bounds");
    }
    pixels[args.index] = args.color;
    await ctx.db.patch(canvas._id, {
      pixels,
      updatedAt: Date.now(),
    });
    return { success: true };
  },
});

export const clearCanvas = mutation({
  args: {
    color: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const canvas = await ctx.db.query("canvas").first();
    if (!canvas) {
      throw new Error("Canvas not found");
    }
    const color = args.color ?? CANVAS_COLOR;
    const pixels = Array(CANVAS_SIZE * CANVAS_SIZE).fill(color);
    await ctx.db.patch(canvas._id, {
      pixels,
      updatedAt: Date.now(),
    });
    return { success: true };
  },
});

export const placePixel = mutation({
  args: {
    x: v.number(),
    y: v.number(),
    color: v.string(),
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    const lastPixel = await ctx.db
      .query("pixelHistory")
      .filter((q) => q.eq(q.field("userId"), args.userId))
      .order("desc")
      .first();

    console.log(lastPixel);
  },
});
