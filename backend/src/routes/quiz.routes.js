const express = require("express");

const {
    startQuiz,
    submitQuiz
} = require("../controllers/quiz.controller");

const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:topicId", startQuiz);

router.post("/:topicId/submit", auth, submitQuiz);

module.exports = router;