import {DatabaseSync} from 'node:sqlite';
import path from 'node:path';
import fs from 'fs';


const robloxDbPath = path.join(import.meta.dirname, "roblox.db");
const db = new DatabaseSync(robloxDbPath);

const schemaPath = path.join(import.meta.dirname, "schema.sql");
const seedPath = path.join(import.meta.dirname, "seed.sql");

try {
    const schemaData = fs.readFileSync(schemaPath, 'utf8');
    db.exec(schemaData);
    const seedData = fs.readFileSync(seedPath, 'utf8');
    db.exec(seedData);
} catch (err){
    console.error('Database initialization failed:', err);
    throw err;
}
export default db;