import { Pool } from "pg";
import dotenv from 'dotenv'

dotenv.config()

export const connPool = new Pool({
    user: process.env.POSTGRES_USER,
    host: process.env.DATABASE_HOST,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    port: parseInt(process.env.DATABASE_PORT || '5432'),
})