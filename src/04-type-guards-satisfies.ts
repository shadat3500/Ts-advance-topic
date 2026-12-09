export {};

class AppError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}

function isAppError(err: unknown): err is AppError {
  return err instanceof AppError;
}

function getErrorMessage(err: unknown): string {
  if (isAppError(err)) return `${err.statusCode}: ${err.message}`;
  if (err instanceof Error) return err.message;
  if (typeof err === 'string') return err;
  return 'Something went wrong';
}

try {
  throw new AppError(404, 'Not found');
} catch (err) {
  console.log(getErrorMessage(err));
}

try {
  throw 'just a string';
} catch (err) {
  console.log(getErrorMessage(err));
}

const services = {
  auth: 'http://localhost:4001',
  blog: 'http://localhost:4002',
} satisfies Record<string, string>;

console.log(services.auth);
// @ts-expect-error
console.log(services.uplod);
