import dotenv from 'dotenv'
import { configSchema } from './schema/config.schema.js'

dotenv.config()

const { error, value: config } = configSchema.validate(process.env)

if (error) {
    throw new Error(`Config validation error: ${error.message}`);
}

export { config }