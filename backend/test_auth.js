const API_URL = 'http://localhost:5000/api/users';

const testAuth = async () => {
    const testUser = {
        name: "Test User",
        email: `test${Date.now()}@example.com`,
        password: "password123"
    };

    console.log("Testing Registration...");
    try {
        const regRes = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(testUser)
        });

        if (regRes.ok) {
            const data = await regRes.json();
            console.log("Registration Success:", regRes.status);
            if (data.token) {
                console.log("✅ Token received on register");
            } else {
                console.log("❌ No token received on register");
            }
        } else {
            const err = await regRes.json();
            console.error("Registration Failed:", err);
        }

    } catch (error) {
        console.error("Registration Error:", error.message);
    }

    console.log("\nTesting Login...");
    try {
        const loginRes = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: testUser.email,
                password: testUser.password
            })
        });

        if (loginRes.ok) {
            const data = await loginRes.json();
            console.log("Login Success:", loginRes.status);
            if (data.token) {
                console.log("✅ Token received on login");
            } else {
                console.log("❌ No token received on login");
            }
        } else {
            const err = await loginRes.json();
            console.error("Login Failed:", err);
        }
    } catch (error) {
        console.error("Login Error:", error.message);
    }
};

testAuth();
