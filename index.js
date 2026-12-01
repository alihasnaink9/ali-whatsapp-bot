import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Ali WhatsApp Bot Engine is Running 🤖");
});

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    bot: "Ali WhatsApp Bot"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Ali WhatsApp Bot running on ${PORT}`);
});
