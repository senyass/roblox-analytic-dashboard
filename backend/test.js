import { getUserById, upsertUser } from "./database/users.js";
import {fetchUserByUsername, fetchUserInventory} from "./services/roblox.js"
import {syncUserInventory, getInventoryCount, getInventoryByCategory, getInventoryByBodyRegion, getInventoryCategoriesByRegion} from './database/inventory.js'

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

syncUserInventory(user.id, items);

console.log(items.length + ' total items in inventory');
console.log(getInventoryCount(user.id) + ' inventory items');
console.table(getInventoryByCategory(user.id));
console.table(getInventoryByBodyRegion(user.id));
console.table(getInventoryCategoriesByRegion(user.id, 'OTHER'));

