import { z } from 'zod';

export const createPostSchema = z.object({
  title: z.string().min(3),
  content: z.string().min(1),
});

export type CreatePostDto = z.infer<typeof createPostSchema>;
