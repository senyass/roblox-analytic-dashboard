export async function fetchUserByUsername(username) {
    try {
        const response = await fetch("https://users.roblox.com/v1/usernames/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                usernames: [username],
                excludeBannedUsers: true
            })
        })
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        if (result.data.length === 0) {
            throw new Error('User does not exist');
        }
        return result.data[0];
    } catch (error) {
        console.error(error.message);
        throw error;
    }
};


export async function fetchUserInventory(userId){
    const url = new URL(`https://apis.roblox.com/cloud/v2/users/${userId}/inventory-items`);
    url.searchParams.set("maxPageSize", 100);
    try {
        let result;
        let pageToken = "";
        const items = [];
        do {
            if (pageToken) {
                url.searchParams.set("pageToken", pageToken);
            }
            const response = await fetch(url, {
                headers: {
                    "x-api-key": process.env.ROBLOX_API_KEY,
                }
            }, )
            if (response.status === 403) {
                throw new Error('Inventory access denied');
            }
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            result = await response.json();

            for (const item of result.inventoryItems){
                items.push(item);
            }

            pageToken = result.nextPageToken;
            
        } while (pageToken && result.inventoryItems.length !== 0);

        return items;
    } catch (error) {
        console.error(error.message);
        throw error;
    }
}
