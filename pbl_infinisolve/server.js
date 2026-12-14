const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

app.post("/calculate", (req, res) => {
    try {
        const { expression } = req.body;

        if (!/^[0-9+\-*/(). ]+$/.test(expression)) {
            return res.status(400).json({ error: "Invalid expression" });
        }

        let result = new Function(`return ${expression}`)();
        res.json({ result });
    } catch (error) {
        res.status(400).json({ error: "Calculation error" });
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));


