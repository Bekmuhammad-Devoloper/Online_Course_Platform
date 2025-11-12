import { ResData } from './resData.js';


function errorHandler(err, req, res, next) {
    const message = err.message || 'Internal Server Error';
    const statusCode = err.statusCode || 500;
    const response = new ResData(statusCode, message, null);
    res.status(statusCode).json(response);
}

export { errorHandler };