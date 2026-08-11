const Question = require("../models/Question");
const QuizAttempt = require("../models/QuizAttempt");

const startQuiz = async (req, res) => {
    try {
        const { topicId } = req.params;

        const questions = await Question.find({
            topic: topicId
        }).select("-correctAnswer");

        res.status(200).json({
            message: "Quiz started successfully",
            totalQuestions: questions.length,
            questions
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to start quiz",
            error: error.message
        });
    }
};

const submitQuiz = async (req, res) => {
    try {
        const { topicId } = req.params;
        const { answers } = req.body;

        if (!answers || !Array.isArray(answers)) {
            return res.status(400).json({
                message: "Answers must be provided as an array"
            });
        }

        const questions = await Question.find({
            topic: topicId
        });

        let score = 0;

        const evaluatedAnswers = answers.map((answer) => {
            const question = questions.find(
                (question) =>
                    question._id.toString() === answer.question
            );

            if (!question) {
                return null;
            }

            const isCorrect =
                question.correctAnswer === answer.selectedAnswer;

            if (isCorrect) {
                score++;
            }

            return {
                question: question._id,
                selectedAnswer: answer.selectedAnswer,
                isCorrect
            };
        }).filter(Boolean);

        const attempt = await QuizAttempt.create({
            user: req.user.id,
            topic: topicId,
            score,
            totalQuestions: questions.length,
            answers: evaluatedAnswers
        });

        res.status(201).json({
            message: "Quiz submitted successfully",
            score,
            totalQuestions: questions.length,
            attemptId: attempt._id
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to submit quiz",
            error: error.message
        });
    }
};

module.exports = {
    startQuiz,
    submitQuiz
};