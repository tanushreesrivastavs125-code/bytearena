const express = require("express");

const {
    createQuestion,
    getQuestions,
    getQuestionById,
    getQuestionsByTopic
} = require("../controllers/question.controller");

const router = express.Router();

// Create a question
router.post("/", createQuestion);

// Get all questions
router.get("/", getQuestions);

// Get questions by topic
router.get("/topic/:topicId", getQuestionsByTopic);

// Get one question
router.get("/:id", getQuestionById);

module.exports = router;