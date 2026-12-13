```js
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/submit", async (req, res) => {
    console.log("Получен запрос /submit");

    const { username } = req.body || {};

    if (
        !username ||
        !/^[a-zA-Z0-9_]{3,20}$/.test(username)
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid username"
        });
    }

    const token = process.env.BOT_TOKEN;
    const chatId = process.env.CHAT_ID;

    if (!token || !chatId) {
        console.error("BOT_TOKEN или CHAT_ID не настроены");

        return res.status(500).json({
            success: false
        });
    }

    try {
        const response = await fetch(
            `https://api.telegram.org/bot${token}/sendMessage`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: "Новый Roblox никнейм: " + username
                })
            }
        );

        const details = await response.text();

        if (!response.ok) {
            console.error(
                "Telegram API:",
                response.status,
                details
            );

            return res.status(502).json({
                success: false
            });
        }

        console.log("Сообщение успешно отправлено в Telegram");

        return res.json({
            success: true
        });

    } catch (error) {
        console.error("Ошибка сервера:", error.message);

        return res.status(500).json({
            success: false
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server started on port " + PORT);
});
```
