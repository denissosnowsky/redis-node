import type { Request, Response, NextFunction } from "express";
import { type ZodSchema } from "zod";

export const validate =
  <T>(schema: ZodSchema<T>) =>
  (req: Request, res: Response, next: NextFunction) => {
    const { error, success } = schema.safeParse(req.body);
    if (!success) {
      return res.status(400).json({ errors: error.issues });
    }
    next();
  };
