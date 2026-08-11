const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const topicRoutes = require("./routes/topic.routes");
const questionRoutes = require("./routes/question.routes");
const quizRoutes = require("./routes/quiz.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/topics", topicRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/quizzes", quizRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "ByteArena backend is running!"
    });
});

module.exports = app;