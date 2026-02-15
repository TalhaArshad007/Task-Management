import axios from "axios";

const API_URL = "http://localhost:5000/api";

const runTest = async () => {
    try {
        console.log("1. Registering/Logging in User...");
        const user = { name: "TestUser", email: `test${Date.now()}@test.com`, password: "password123" };
        let loginRes;
        try {
            await axios.post(`${API_URL}/users/register`, user);
            loginRes = await axios.post(`${API_URL}/users/login`, { email: user.email, password: user.password });
        } catch (e) {
            // If fail, try login directly if specific user (but here random email)
            console.log("Registration failed, trying random login? No, unique email used.");
            throw e;
        }

        const token = loginRes.data.token;
        console.log("   User Logged In. Token received.");
        const config = { headers: { Authorization: `Bearer ${token}` } };

        console.log("2. Creating Task...");
        const taskRes = await axios.post(`${API_URL}/tasks`, { title: "Test Task", description: "Desc" }, config);
        const taskId = taskRes.data.task._id;
        console.log(`   Task Created: ${taskId}. Completed: ${taskRes.data.task.completed}`);

        console.log("3. Marking Task as Complete (PUT)...");
        const updateRes1 = await axios.put(`${API_URL}/tasks/${taskId}`, { completed: true }, config);
        console.log(`   Task Updated. New Status: ${updateRes1.data.updatedTask.completed}`);

        if (updateRes1.data.updatedTask.completed !== true) {
            throw new Error("FAILED: Task did not mark as complete.");
        }

        console.log("4. Fetching Task to Verify persistence...");
        const getRes = await axios.get(`${API_URL}/tasks/${taskId}`, config);
        console.log(`   Fetched Task Status: ${getRes.data.completed}`);

        if (getRes.data.completed !== true) {
            throw new Error("FAILED: Persistence check failed.");
        }

        console.log("5. Marking Task as Incomplete (PUT)...");
        const updateRes2 = await axios.put(`${API_URL}/tasks/${taskId}`, { completed: false }, config);
        console.log(`   Task Updated. New Status: ${updateRes2.data.updatedTask.completed}`);

        if (updateRes2.data.updatedTask.completed !== false) {
            throw new Error("FAILED: Task did not mark as incomplete.");
        }

        console.log("SUCCESS: API Logic Verified.");

    } catch (error) {
        console.error("TEST FAILED:", error.message);
        if (error.response) console.error("Data:", error.response.data);
    }
};

runTest();
