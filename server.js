const express = require("express");
const path = require("path");

const app = express();

app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/submit", express.json(), (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).json({
            success: false
        });
    }

    console.log("Новый ник Roblox:", username);

    res.json({
        success: true,
        message: "Ник принят!"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server started on port " + PORT);
});
