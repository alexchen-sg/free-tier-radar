import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  entries: defineTable({
    name: v.string(),
    offer: v.string(),
    amount: v.string(),
    expires: v.string(),
    link: v.string(),
    createdAt: v.number(),
  }).index("by_created", ["createdAt"]),
});
