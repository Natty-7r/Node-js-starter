export class HttpError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public property?: string
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

export class BadRequestError extends HttpError {
  constructor(message: string = 'Bad Request', property?: string) {
    super(400, message, property);
  }
}

export class UnauthorizedError extends HttpError {
  constructor(message: string = 'Unauthorized', property?: string) {
    super(401, message, property);
  }
}

export class ForbiddenError extends HttpError {
  constructor(message: string = 'Forbidden', property?: string) {
    super(403, message, property);
  }
}

export class NotFoundError extends HttpError {
  constructor(message: string = 'Not Found', property?: string) {
    super(404, message, property);
  }
}

export class InternalServerError extends HttpError {
  constructor(message: string = 'Internal Server Error', property?: string) {
    super(500, message, property);
  }
}
