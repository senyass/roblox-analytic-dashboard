import { getUserById, upsertUser } from "./database/users.js";
import {fetchUserByUsername, fetchUserInventory} from "./services/roblox.js"

const user = await fetchUserByUsername("chuuuyaaaaa");
upsertUser(user);
const userById = getUserById(user.id);
console.log(userById);
console.log(await fetchUserInventory(user.id));