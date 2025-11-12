import dotenv from 'dotenv';
import Joi from 'joi';

dotenv.config();

export const configSchema = Joi.object({
    NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
    PORT: Joi.number().default(3000),
    DB_PATH: Joi.string().default('./data/database.json'),
}).unknown(true);

export const config = {
    PORT: Number(process.env.PORT) || 3000,
    NODE_ENV: process.env.NODE_ENV || 'development',
    DB_PATH: process.env.DB_PATH || './data/database.json',
};