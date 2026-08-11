const Question = require("../models/Question");

// Create a question
const createQuestion = async (req, res) => {
    try {
        const question = await Question.create(req.body);

        res.status(201).json({
            message: "Question created successfully",
            question
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create question",
            error: error.message
        });
    }
};

// Get all questions
const getQuestions = async (req, res) => {
    try {
        const questions = await Question.find()
            .populate("topic", "title");

        res.status(200).json(questions);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch questions",
            error: error.message
        });
    }
};

// Get one question
const getQuestionById = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id)
            .populate("topic", "title");

        if (!question) {
            return res.status(404).json({
                message: "Question not found"
            });
        }

        res.status(200).json(question);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch question",
            error: error.message
        });
    }
};

// Get questions by topic
const getQuestionsByTopic = async (req, res) => {
    try {
        const questions = await Question.find({
            topic: req.params.topicId
        }).populate("topic", "name");

        res.status(200).json(questions);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch questions",
            error: error.message
        });
    }
};

module.exports = {
    createQuestion,
    getQuestions,
    getQuestionById,
    getQuestionsByTopic
};