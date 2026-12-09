import express, { Request, Response } from 'express';
import { CreatePostDto, createPostSchema } from './05-post.schema';
import { validateRequest } from './05-validateRequest';

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  req.user = { userId: 'user_1', email: 'alice@example.com' };
  next();
});

app.get('/posts/:id', (req: Request<{ id: string }>, res: Response) => {
  res.json({ id: req.params.id });
});

app.get('/posts', (req: Request<{}, unknown, unknown, { page?: string }>, res: Response) => {
  res.json({ page: Number(req.query.page ?? 1) });
});

app.post(
  '/posts',
  validateRequest(createPostSchema),
  (req: Request<{}, unknown, CreatePostDto>, res: Response) => {
    res.status(201).json({ ...req.body, authorId: req.user?.userId });
  },
);

app.listen(5000, () => console.log('http://localhost:5000'));
