import { NextFunction, Request, Response } from 'express';

// Express 4 ignores rejected promises, and an unhandled rejection stops the Node process.
// Wrapping a route handler sends the error to the error middleware instead.
export const asyncHandler =
  (handler: (req: Request, res: Response, next: NextFunction) => unknown) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await handler(req, res, next);
    } catch (error) {
      next(error);
    }
  };
