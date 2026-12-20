import db from './database.js'

const upsertUserSqlStatement = db.prepare(`INSERT INTO Users (user_id, username, display_name)
                                            VALUES (?, ?, ?)
                                            ON CONFLICT(user_id) DO UPDATE SET username = excluded.username, display_name = excluded.display_name`)

                                            
const getUserSqlStatement = db.prepare(`SELECT * FROM Users
                                        WHERE user_id = ?`)


export function upsertUser(user){
    upsertUserSqlStatement.run(user.id, user.name, user.displayName);
}

export function getUserById(userId){
    return getUserSqlStatement.get(userId);
}


