import pg from "pg";
import { env } from "./env.js";

pg.types.setTypeParser(20, (value) => Number(value));

const pool = new pg.Pool(env.db);

export default pool;
