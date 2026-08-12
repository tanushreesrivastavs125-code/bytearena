const mongoose = require("mongoose");

// Validate question creation request
const validateQuestion = (req, res, next) => {
    const {
        title,
        description,
        difficulty,
        topic,
        options,
        correctAnswer
    } = req.body;

    if (
        !title ||
        !description ||
        !difficulty ||
        !topic ||
        !options ||
        !correctAnswer
    ) {
        return res.status(400).json({
            message: "All question fields are required"
        });
    }

    if (!mongoose.Types.ObjectId.isValid(topic)) {
        return res.status(400).json({
            message: "Invalid topic ID"
        });
    }

    if (!["Easy", "Medium", "Hard"].includes(difficulty)) {
        return res.status(400).json({
            message: "Difficulty must be Easy, Medium, or Hard"
        });
    }

    if (!Array.isArray(options) || options.length < 2) {
        return res.status(400).json({
            message: "Options must be an array with at least 2 values"
        });
    }

    if (!options.includes(correctAnswer)) {
        return res.status(400).json({
            message: "Correct answer must match one of the options"
        });
    }

    next();
};

// Validate quiz submission request
const validateQuizSubmission = (req, res, next) => {
    const { answers } = req.body;

    if (!Array.isArray(answers)) {
        return res.status(400).json({
            message: "Answers must be provided as an array"
        });
    }

    for (const answer of answers) {
        if (!answer.question || !answer.selectedAnswer) {
            return res.status(400).json({
                message: "Each answer must contain question and selectedAnswer"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(answer.question)) {
            return res.status(400).json({
                message: "Invalid question ID"
            });
        }
    }

    next();
};

module.exports = {
    validateQuestion,
    validateQuizSubmission
};