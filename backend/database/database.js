import {DatabaseSync} from 'node:sqlite';
import path from 'node:path';
import fs from 'fs';


const robloxDbPath = path.join(import.meta.dirname, "roblox.db");
const db = new DatabaseSync(robloxDbPath);

const schemaPath = path.join(import.meta.dirname, "schema.sql");
try {
    const data = fs.readFileSync(schemaPath, 'utf8');
    db.exec(data);
} catch (err){
    console.error('Database initialization failed:', err);
    throw err;
}
export default db;