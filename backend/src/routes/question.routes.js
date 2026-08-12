const express = require("express");

const {
    createQuestion,
    getQuestions,
    getQuestionById,
    getQuestionsByTopic
} = require("../controllers/question.controller");

const {
    validateQuestion
} = require("../middleware/validationMiddleware");

const router = express.Router();

// Create a question
router.post("/", validateQuestion, createQuestion);

// Get all questions
router.get("/", getQuestions);

// Get questions by topic
router.get("/topic/:topicId", getQuestionsByTopic);

// Get one question
router.get("/:id", getQuestionById);

module.exports = router;