import express from 'express';
import { getUserById, upsertUser } from "./database/users.js";
import {fetchUserByUsername, fetchUserInventory} from "./services/roblox.js"

const app = express();
const port = 3000;

app.use(express.json());


app.get('/', (request, response) => {
  response.send('Hello World!');
})

app.post('/api/users/sync', async (request, response) => {
  try {
    const username = request.body?.username;

    if (typeof username !== 'string' || username.trim().length === 0) {
      return response.status(400).json({ error: 'Username is invalid' });
    }

    const user = await fetchUserByUsername(username.trim());
    upsertUser(user);
    const userById = getUserById(user.id);

    return response.status(200).json(userById);

  } catch (error) {
    if (error.message === 'User does not exist') {
      return response.status(404).json({ error: 'User not found' });
    }

    console.error('Error syncing user:', error);
    return response.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});