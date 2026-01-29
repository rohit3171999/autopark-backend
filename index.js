const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// JSON data read karne ke liye
app.use(express.json());

// Latest distance store karne ke liye
let latestDistance = 0;

// ✅ Arduino yahan POST karega
app.post("/distance", (req, res) => {
    const { distance } = req.body;

    if (distance !== undefined) {
        latestDistance = distance;
        console.log("Distance received from Arduino:", distance);
        res.status(200).send("OK");
    } else {
        res.status(400).send("Invalid data");
    }
});

// ✅ React / Browser yahan se GET karega
app.get("/distance", (req, res) => {
    res.json({ distance: latestDistance });
});

// Root test
app.get("/", (req, res) => {
    res.send("AutoPark-Guard Backend Running");
});

// Server start
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
