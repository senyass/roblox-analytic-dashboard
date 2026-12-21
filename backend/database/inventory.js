import db from './database.js'

const upsertItemsSqlStatement = db.prepare(`
                                            INSERT INTO Items (asset_id, asset_type)
                                            VALUES (?, ?)
                                            ON CONFLICT(asset_id) DO UPDATE SET asset_type = excluded.asset_type;
                                            `)

const insertUserInventorySqlStatement = db.prepare(`
                                            INSERT INTO UserInventory (instance_id, user_id, asset_id, acquire_time, is_collectible)
                                            VALUES (?, ?, ?, ?, ?)
                                            `)

const deleteUserInventorySqlStatement = db.prepare(`DELETE FROM UserInventory 
                                            WHERE user_id = ?;
                                            `)

const addUnknownAssetTypeSqlStatement = db.prepare(`INSERT INTO AssetTypes (asset_type, body_region)
                                                VALUES (?, 'OTHER')
                                                ON CONFLICT (asset_type) DO NOTHING;
                                            `)


const countInventoryItemsSqlStatement = db.prepare(`SELECT COUNT(*)
                                        AS InventoryCount
                                        FROM UserInventory 
                                        WHERE user_id = ?`)

const countInvByCatSqlStatement = db.prepare(`SELECT asset_type, COUNT(asset_type) AS item_count 
                                    FROM Items 
                                    INNER JOIN UserInventory USING(asset_id)
                                    WHERE user_id = ?
                                    GROUP BY asset_type
                                    ORDER BY item_count DESC
                                    `)

const countInvByBodySqlStatement = db.prepare(`SELECT body_region, COUNT(body_region) AS region_count,  ROUND(100.0 * COUNT(body_region) / SUM(COUNT(body_region)) OVER(), 2) AS percentage
                                    FROM AssetTypes
                                    INNER JOIN Items USING(asset_type)
                                    INNER JOIN UserInventory USING(asset_id)
                                    WHERE user_id = ?
                                    GROUP BY body_region
                                    ORDER BY region_count DESC
                                    `)

const countInvCatByRegionSqlStatement = db.prepare(`SELECT asset_type, COUNT(asset_type) AS item_count
                                    FROM AssetTypes
                                    INNER JOIN Items USING(asset_type)
                                    INNER JOIN UserInventory USING(asset_id)
                                    WHERE user_id = ? AND body_region = ?
                                    GROUP BY asset_type
                                    ORDER BY item_count DESC
                                    `)

const checkInstanceSqlStatement = db.prepare(`
    SELECT user_id, asset_id
    FROM UserInventory
    WHERE instance_id = ?
`);

export function syncUserInventory(userId, inventoryItems) {
    db.exec('BEGIN TRANSACTION SyncUserInventory;');
    try {
        deleteUserInventorySqlStatement.run(userId);
        for (const item of inventoryItems) {
            if (item.assetDetails == null) {
                continue;
            }
            addUnknownAssetTypeSqlStatement.run(item.assetDetails.inventoryItemAssetType);
            upsertItemsSqlStatement.run(item.assetDetails.assetId, item.assetDetails.inventoryItemAssetType);
            insertUserInventorySqlStatement.run(item.assetDetails.instanceId, userId, item.assetDetails.assetId, item.addTime ?? null, item.assetDetails.collectibleDetails ? 1 : 0);
        }
        db.exec('COMMIT;')
    } catch (error) {
        db.exec('ROLLBACK;');
        throw error;
    }
}

export function getInventoryCount(userId){
    return countInventoryItemsSqlStatement.get(userId).InventoryCount;
}

export function getInventoryByCategory(userId) {
    return countInvByCatSqlStatement.all(userId);
}

export function getInventoryByBodyRegion(userId) {
    return countInvByBodySqlStatement.all(userId);
}

export function getInventoryCategoriesByRegion(userId, bodyRegion){
    return countInvCatByRegionSqlStatement.all(userId, bodyRegion);
}