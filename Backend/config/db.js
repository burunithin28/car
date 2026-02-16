import { Pool } from "pg";
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_SERVER,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: parseInt(process.env.DB_PORT) || 5432,
  ssl: false,
});

export default pool;
