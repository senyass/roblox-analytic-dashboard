import express from 'express';
import { getUserById, upsertUser } from "./database/users.js";
import {fetchUserByUsername, fetchUserInventory} from "./services/roblox.js"
import { syncUserInventory, getInventoryCount, getInventoryByBodyRegion, getInventoryByCategory, getInventoryCategoriesByRegion } from './database/inventory.js';
import path from 'path';
import { rateLimit } from 'express-rate-limit';

const app = express();
const port = process.env.PORT ?? 3000;

if (process.env.RENDER === 'true') {
    app.set('trust proxy', 1);
}

const validRegions = new Set(['HEAD', 'TORSO', 'LEGS', 'OTHER'])

const syncRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: 'Too many searches! Please wait a minute before trying again.'
  }
});

app.use(express.json());

app.use(express.static(path.join(import.meta.dirname, '../frontend/dist')));

app.post('/api/users/sync', syncRateLimiter, async (request, response) => {
  try {
    const username = request.body?.username;

    if (typeof username !== 'string' || username.trim().length === 0) {
      return response.status(400).json({ error: 'Username is invalid' });
    }

    const user = await fetchUserByUsername(username.trim());
    upsertUser(user);
    const userById = getUserById(user.id);

    const inventory = await fetchUserInventory(user.id);
    syncUserInventory(user.id, inventory)

    const invCount = getInventoryCount(user.id);

    return response.status(200).json({'user' : userById, 'inventoryCount' : invCount});

  } catch (error) {
    if (error.message === 'User does not exist') {
      return response.status(404).json({ error: 'User not found' });
    }

    if (error.message === 'Inventory access denied') {
      return response.status(403).json({ error: 'Inventory access denied' });
    }

    console.error('Error syncing user:', error);
    return response.status(500).json({ error: 'Internal server error' });
  }
});

const validateUser = function (request, response, next) {
  const userIdString = request.params.userId;
  const userId = Number(userIdString);
  if (!Number.isSafeInteger(userId) || userId <= 0 ) {
      return response.status(400).json({ error: 'UserId is invalid' });
  }

  const user = getUserById(userId);

  if (user == undefined) {
      return response.status(404).json({ error: 'User not found' });
  }

  request.user = user;
  next();
}


app.get('/api/users/:userId/analytics/', validateUser, (request, response) => {
  try {
    const invCount = getInventoryCount(request.user.user_id);
    const invByCat = getInventoryByCategory(request.user.user_id);
    const invByRegion = getInventoryByBodyRegion(request.user.user_id);

    return response.status(200).json({'user' : request.user, 'inventoryCount' : invCount, 'inventoryByCategory' : invByCat, 'inventoryByBodyRegion' : invByRegion});

  } catch (error) {
    return response.status(500).json({ error: 'Internal server error' });
  }
})

app.get('/api/users/:userId/inventory/:region', validateUser, (request, response) => {
  try {
    const region = request.params.region.toUpperCase();
    if (!validRegions.has(region)){
      return response.status(400).json({ error: 'Region is invalid. Must be one of the following: ' + [...validRegions] });
    }
    const invCatByRegion = getInventoryCategoriesByRegion(request.user.user_id, region);

    return response.status(200).json({'user' : request.user, 'inventoryCategoriesByRegion' : invCatByRegion});

  } catch (error) {
    return response.status(500).json({ error: 'Internal server error' });
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});



