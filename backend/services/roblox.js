async function fetchUserByUsername(username) {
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
}

export default fetchUserByUsername;