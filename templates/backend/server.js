const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// TEMP LOGIN
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (email === "test@gmail.com" && password === "1234") {
        return res.json({ success: true });
    } else {
        return res.json({ success: false, message: "Invalid login" });
    }
});

// TEMP SAVE RESUME
app.post("/save-resume", (req, res) => {
    const resumeData = req.body;
    console.log("Resume Received:", resumeData);

    res.json({ success: true, link: "https://myresume.com/agent-isha" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
