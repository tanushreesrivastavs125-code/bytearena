const express = require("express");

const {
    startQuiz,
    submitQuiz
} = require("../controllers/quiz.controller");

const {
    validateQuizSubmission
} = require("../middleware/validationMiddleware");

const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:topicId", startQuiz);

router.post(
    "/:topicId/submit",
    auth,
    validateQuizSubmission,
    submitQuiz
);

module.exports = router;
