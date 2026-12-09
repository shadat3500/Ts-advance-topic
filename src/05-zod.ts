import { createPostSchema } from './05-post.schema';

console.log(createPostSchema.parse({ title: 'Hello', content: 'World' }));

const result = createPostSchema.safeParse({ title: 123 });

if (result.success) {
  console.log(result.data);
} else {
  console.log(result.error.issues.map((issue) => issue.message));
}
