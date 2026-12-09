import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

export const validateRequest = (schema: z.ZodType) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({ success: false, errors: result.error.issues.map((i) => i.message) });
      return;
    }

    req.body = result.data;
    next();
  };
};
