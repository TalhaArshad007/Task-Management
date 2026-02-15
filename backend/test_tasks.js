const API_URL = 'http://localhost:5000/api';

const testTaskIsolation = async () => {
    const user1 = { name: "User 1", email: `u1_${Date.now()}@test.com`, password: "password123" };
    const user2 = { name: "User 2", email: `u2_${Date.now()}@test.com`, password: "password123" };

    let token1, token2;

    try {
        // Register User 1
        const res1 = await fetch(`${API_URL}/users/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user1)
        });
        token1 = (await res1.json()).token;
        console.log("User 1 Registered");

        // Register User 2
        const res2 = await fetch(`${API_URL}/users/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user2)
        });
        token2 = (await res2.json()).token;
        console.log("User 2 Registered");

        // User 1 creates a task
        await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token1}`
            },
            body: JSON.stringify({ title: "User 1 Task", description: "This is for User 1" })
        });
        console.log("User 1 Task Created");

        // User 2 creates a task
        await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token2}`
            },
            body: JSON.stringify({ title: "User 2 Task", description: "This is for User 2" })
        });
        console.log("User 2 Task Created");

        // Verify User 1 sees ONLY User 1 tasks
        const tasks1Res = await fetch(`${API_URL}/tasks`, {
            headers: { 'Authorization': `Bearer ${token1}` }
        });
        const tasks1 = await tasks1Res.json();
        console.log("User 1 Tasks:", tasks1.length);
        if (tasks1.every(t => t.title === "User 1 Task")) {
            console.log("✅ User 1 sees correct tasks");
        } else {
            console.log("❌ User 1 sees WRONG tasks");
        }

        // Verify User 2 sees ONLY User 2 tasks
        const tasks2Res = await fetch(`${API_URL}/tasks`, {
            headers: { 'Authorization': `Bearer ${token2}` }
        });
        const tasks2 = await tasks2Res.json();
        console.log("User 2 Tasks:", tasks2.length);
        if (tasks2.every(t => t.title === "User 2 Task")) {
            console.log("✅ User 2 sees correct tasks");
        } else {
            console.log("❌ User 2 sees WRONG tasks");
        }

    } catch (err) {
        console.error("Test Failed:", err);
    }
};

testTaskIsolation();
