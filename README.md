# Super Fun Roblox Dashboard

[**Try it out :D**](https://roblox-analytic-dashboard.onrender.com/) · [SQL queries](backend/database/inventory.js) · [Postman collection](docs/postman/dashboard.postman_collection.json)

I made a Roblox inventory dashboard where the avatar is the menu! Search for a username with a public inventory, then click the head, torso or legs to see item counts by category. Gear and animations live in the little red backpack.

<p align="center">
  <img src="docs/images/dashboard.png" width="78%" alt="Desktop dashboard showing 113 torso items out of 348, grouped by category">
  <img src="docs/images/mobile.png" width="19%" alt="Mobile dashboard showing 108 head items, including 29 hats">
</p>

## Design

I wanted it to feel like Roblox in 2010, right down to the tiny red X. Here are my **Figma wireframes** and a few pics I used for inspiration.

<table>
  <tr>
    <td width="52%" align="center" valign="middle"><img src="docs/images/figma-wireframes.webp" width="100%" alt="Figma wireframes showing the avatar, hover state and inventory window"></td>
    <td width="27%" align="center" valign="middle"><img src="docs/images/roblox-dance-floor.webp" width="100%" alt="Two Roblox avatars saying cheese on a colorful dance floor"><br><img src="docs/images/roblox-sunset.webp" width="100%" alt="A classic Roblox house on a studded baseplate at sunset"></td>
    <td width="21%" align="center" valign="middle"><img src="docs/images/roblox-collage.webp" width="100%" alt="Retro Roblox collage with a rainbow, a blocky avatar and a pixel speech bubble"></td>
  </tr>
</table>

**My Figma mockup next to the old Roblox homepage**

<p align="center">
  <img src="docs/images/figma-mockup.webp" width="86%" alt="My Figma mockup next to the classic Roblox homepage">
</p>

## What I used

- **Frontend** · React, JavaScript, Vite and Tailwind CSS. I traced the avatar with [SVG paths](frontend/src/components/Avatar.jsx) so each part is clickable.
- **Backend** · Node.js and Express handle username lookups and sync inventory data through the [Roblox Open Cloud REST API](https://create.roblox.com/docs/cloud/guides/inventory).
- **Analytics** · I used [SQLite joins, grouped counts and a window function](backend/database/inventory.js) to calculate each region's share of the inventory.
- **Testing & deployment** · Postman for API testing, Git and GitHub for version control, Render for hosting.

<details>
<summary>Inventory database diagram</summary>

```mermaid
erDiagram
    direction LR
    Users ||--o{ UserInventory : ""
    Items ||--o{ UserInventory : ""
    AssetTypes ||--o{ Items : ""
    Users {
        INTEGER user_id PK
        TEXT username
    }
    UserInventory {
        INTEGER user_id PK, FK
        INTEGER instance_id PK
        INTEGER asset_id FK
    }
    Items {
        INTEGER asset_id PK
        TEXT asset_type FK
    }
    AssetTypes {
        TEXT asset_type PK
        TEXT body_region
    }
```

[Full schema](backend/database/schema.sql) · [Asset type mappings](backend/database/seed.sql)

</details>

<details>
<summary>Run it locally</summary>

Use Node.js 24 and npm. Save your [Roblox Open Cloud API key](https://create.roblox.com/docs/cloud/auth/api-keys) as `ROBLOX_API_KEY` in `backend/.env`. Keep this file out of Git.

1. In `backend`, run `npm ci`, then `node --env-file=.env server.js`.
2. In a second terminal, open `frontend`, run `npm ci`, then `npm run dev`.
3. Open the URL Vite prints.

</details>
