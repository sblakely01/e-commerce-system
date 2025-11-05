// Implement a custom error class and functions to handle different types of errors gracefully.

export class APIError extends Error {
    statusCode: number;

    constructor(message: string, statusCode: number) {
        super(message);
        this.name = 'APIError'
        this.statusCode = statusCode;
    }
}

