import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("entries").order("desc").take(100);
  },
});

export const add = mutation({
  args: {
    name: v.string(),
    offer: v.string(),
    amount: v.string(),
    expires: v.string(),
    link: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("entries", { ...args, createdAt: Date.now() });
  },
});

export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("entries").take(1);
    if (existing.length > 0) return "already-seeded";
    const seedData = [
      { name: "Nimble", offer: "Web scraping API free tier", amount: "5,000 requests/mo", expires: "ongoing", link: "https://www.nimbleway.com/pricing" },
      { name: "Convex", offer: "Reactive backend free plan", amount: "free plan, no card", expires: "ongoing", link: "https://convex.dev" },
      { name: "Sentry", offer: "Error monitoring Developer plan", amount: "5k errors/mo", expires: "ongoing", link: "https://sentry.io" },
      { name: "Daytona", offer: "Dev sandboxes (Build Break offer)", amount: "$100 credits/builder", expires: "2027-01-03", link: "https://daytona.io" },
      { name: "Firecrawl", offer: "Scraping API (Build Break offer)", amount: "3mo Standard", expires: "2027-01-03", link: "https://firecrawl.dev" },
    ];
    for (const e of seedData) {
      await ctx.db.insert("entries", { ...e, createdAt: Date.now() });
    }
    return "seeded";
  },
});
