const express = require('express');

const path = require('path');

const app = express();

const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get("/", (req, res) => { 
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
})

app.get("/about", (req, res) => { 
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
})

app.get("/api/timer", (req, res) => {
    const seconds = req.query.seconds;

    if (seconds == undefined) {
        return res.status(400).json({
            error: "параметр seconds не передан"
        });
    }

    const durationSeconds = Number(seconds);

    if (seconds.trim() === "" ||
        !Number.isSafeInteger(durationSeconds) ||
        durationSeconds <= 0
    ) {
        return res.status(400).json({
            error: "параметр seconds должен быть положительным целым числом"
        });
    }

    const start = new Date();
    const end = new Date(start.getTime() + durationSeconds * 1000);

    res.json({
        start: start.toISOString(),
        end: end.toISOString(),
        duration: durationSeconds
    });
})


app.listen(PORT, () => { 
    console.log(`Сервер запущен`);
});