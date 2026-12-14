import { z } from "zod";

const faqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

/** Minimal runtime checks for SEO lander records (unique path + required meta). */
export const landerMetaSchema = z.object({
  id: z.string().min(1),
  path: z.string().min(1).startsWith("/"),
  title: z.string().min(1),
  description: z.string().min(1),
  keywords: z.string().optional(),
});

export function assertUniqueLanderPaths(
  label: string,
  items: { id: string; path: string }[],
): void {
  const seen = new Map<string, string>();
  for (const item of items) {
    const prev = seen.get(item.path);
    if (prev) {
      throw new Error(
        `${label}: duplicate path "${item.path}" (${prev} vs ${item.id})`,
      );
    }
    seen.set(item.path, item.id);
  }
}

export function validateLanderMetas(
  label: string,
  items: unknown[],
): void {
  for (const [index, item] of items.entries()) {
    const result = landerMetaSchema.safeParse(item);
    if (!result.success) {
      throw new Error(
        `${label}[${index}] invalid meta: ${result.error.issues.map((i) => i.message).join("; ")}`,
      );
    }
  }
  assertUniqueLanderPaths(
    label,
    items as { id: string; path: string }[],
  );
}

export { faqSchema };
