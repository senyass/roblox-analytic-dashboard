PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS Users (
	user_id INTEGER PRIMARY KEY,
    username TEXT,
	display_name TEXT,
    creation_date TEXT
);

CREATE TABLE IF NOT EXISTS Games (
	game_id INTEGER PRIMARY KEY,
    game_name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Items (
	asset_id INTEGER PRIMARY KEY,
    item_name TEXT,
    asset_type TEXT NOT NULL REFERENCES AssetTypes(asset_type)
);

CREATE TABLE IF NOT EXISTS AssetTypes (
    asset_type TEXT NOT NULL PRIMARY KEY,
    body_region TEXT NOT NULL CHECK (body_region IN ('HEAD', 'TORSO', 'LEGS', 'OTHER'))
);

CREATE TABLE IF NOT EXISTS UserInventory (
    instance_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL REFERENCES Users(user_id),
    asset_id INTEGER NOT NULL REFERENCES Items(asset_id),
    acquire_time TEXT,
    is_collectible INTEGER NOT NULL CHECK (is_collectible IN (0, 1)),
    PRIMARY KEY (user_id, instance_id)
);

CREATE TABLE IF NOT EXISTS UserFavoriteGames (
    user_id INTEGER NOT NULL REFERENCES Users(user_id),
    game_id INTEGER NOT NULL REFERENCES Games(game_id),
    PRIMARY KEY(user_id, game_id)
);

CREATE TABLE IF NOT EXISTS EquippedItems (
    user_id INTEGER NOT NULL REFERENCES Users(user_id),
    asset_id INTEGER NOT NULL REFERENCES Items(asset_id),
    PRIMARY KEY(user_id, asset_id)
);

CREATE TABLE IF NOT EXISTS Friendships (
    user_id_1 INTEGER NOT NULL REFERENCES Users(user_id),
    user_id_2 INTEGER NOT NULL REFERENCES Users(user_id),
    PRIMARY KEY(user_id_1, user_id_2),
    CONSTRAINT ValidFriendship CHECK (user_id_2 > user_id_1)
);

CREATE TABLE IF NOT EXISTS Outfits (
    outfit_id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES Users(user_id),
    outfit_name TEXT NOT NULL,
    is_editable INTEGER NOT NULL CHECK (is_editable IN (0, 1)),
    outfit_type TEXT NOT NULL
);