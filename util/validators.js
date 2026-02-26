import { z } from 'zod';

export const articleSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required.'),

  authors: z
    .string()
    .optional()
    .transform((v) => v?.trim() || null),

  year: z
    .string()
    .optional()
    .refine((v) => !v || /^\d{4}$/.test(v.trim()), {
      message: 'Enter a valid 4-digit year.',
    })
    .transform((v) => (v?.trim() ? parseInt(v.trim(), 10) : null)),

  journal: z
    .string()
    .optional()
    .transform((v) => v?.trim() || null),

  link: z
    .string()
    .optional()
    .refine((v) => !v?.trim() || v.trim().startsWith('http'), {
      message: 'Link must start with http:// or https://',
    })
    .transform((v) => v?.trim() || null),

  abstract: z
    .string()
    .optional()
    .transform((v) => v?.trim() || null),
});

export const highlightSchema = z.object({
  text: z
    .string()
    .min(1, 'Highlight text is required.'),

  page: z
    .string()
    .optional()
    .refine((v) => !v || /^\d+$/.test(v.trim()), {
      message: 'Page must be a number.',
    })
    .transform((v) => (v?.trim() ? parseInt(v.trim(), 10) : null)),

  color: z
    .enum(['yellow', 'blue', 'green'])
    .default('yellow'),
});

export const noteSchema = z.object({
  content: z
    .string()
    .min(1, 'Note cannot be empty.'),
});

export const tagSchema = z.object({
  name: z
    .string()
    .min(1, 'Tag name is required.')
    .max(30, 'Tag name must be 30 characters or fewer.')
    .transform((v) => v.trim()),
});
