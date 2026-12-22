import { z } from "zod";

const heroSlideSchema = z.object({
  id: z.string().min(1),
  imageKey: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string(),
});

const trustMetricSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
});

const differentiatorSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().min(1),
});

const industrySchema = z.object({
  name: z.string().min(1),
  icon: z.string().min(1),
});

const processStepSchema = z.object({
  step: z.number().int().positive(),
  title: z.string().min(1),
  description: z.string().min(1),
});

const categorySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  tagline: z.string(),
  items: z.array(z.string()),
  lead: z.string(),
  availability: z.string(),
  seoTitle: z.string().max(70).optional(),
  seoDescription: z.string().max(160).optional(),
  keywords: z.string().optional(),
});

const productSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  categoryId: z.string().min(1),
  price: z.number().nonnegative().optional(),
  approximatePrice: z.boolean().optional(),
  priceUnit: z.string().optional(),
  capacity: z.string(),
  sizes: z.array(z.string()).optional(),
  material: z.string(),
  color: z.string(),
  structure: z.string(),
  usage: z.string(),
  size: z.string(),
  grade: z.string().optional(),
  finish: z.string().optional(),
  description: z.string().min(1),
  features: z.array(z.string()),
  minimumOrder: z.number().int().positive().optional(),
  imagename: z.string().optional(),
  thumbname: z.string().optional(),
});

export const catalogJsonSchema = z
  .object({
    heroSlides: z.array(heroSlideSchema).min(1),
    trustMetrics: z.array(trustMetricSchema),
    differentiators: z.array(differentiatorSchema),
    industries: z.array(industrySchema),
    processSteps: z.array(processStepSchema),
    categories: z.array(categorySchema).min(1),
    products: z.array(productSchema).min(1),
  })
  .superRefine((data, ctx) => {
    const categoryIds = new Set<string>();
    for (const category of data.categories) {
      if (categoryIds.has(category.id)) {
        ctx.addIssue({
          code: "custom",
          message: `Duplicate category id: ${category.id}`,
          path: ["categories"],
        });
      }
      categoryIds.add(category.id);
    }

    const productIds = new Set<string>();
    for (const product of data.products) {
      if (productIds.has(product.id)) {
        ctx.addIssue({
          code: "custom",
          message: `Duplicate product id: ${product.id}`,
          path: ["products"],
        });
      }
      productIds.add(product.id);

      if (!categoryIds.has(product.categoryId)) {
        ctx.addIssue({
          code: "custom",
          message: `Product "${product.id}" references unknown categoryId "${product.categoryId}"`,
          path: ["products"],
        });
      }
    }
  });

export type CatalogJson = z.infer<typeof catalogJsonSchema>;

export function parseCatalogJson(raw: unknown): CatalogJson {
  return catalogJsonSchema.parse(raw);
}
