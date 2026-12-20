import { getUserById, upsertUser } from "./database/users.js";
import {fetchUserByUsername, fetchUserInventory} from "./services/roblox.js"

const user = await fetchUserByUsername("chuuuyaaaaa");
upsertUser(user);
const userById = getUserById(user.id);
console.log(userById);
const items = await fetchUserInventory(user.id);

const assetTypes = new Set();
for (const item of items){
    if (item.assetDetails != null){
        assetTypes.add(item.assetDetails.inventoryItemAssetType);
    }
}

console.log(assetTypes);

