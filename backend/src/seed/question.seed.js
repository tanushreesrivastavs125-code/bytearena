require("dotenv").config();

const mongoose = require("mongoose");
const Question = require("../models/Question");
const Topic = require("../models/Topic");

const questions = [
    {
        title: "HTML stands for?",
        description: "What does HTML stand for?",
        difficulty: "Easy",
        topicName: "HTML",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Markup Language",
            "Home Tool Markup Language"
        ],
        correctAnswer: "Hyper Text Markup Language"
    },

    {
        title: "Which CSS property changes text color?",
        description: "Which CSS property is used to change the color of text?",
        difficulty: "Easy",
        topicName: "CSS",
        options: [
            "font-color",
            "text-color",
            "color",
            "background-color"
        ],
        correctAnswer: "color"
    },

    {
        title: "Which keyword declares a variable in JavaScript?",
        description: "Which of these is a valid JavaScript variable declaration keyword?",
        difficulty: "Easy",
        topicName: "JavaScript",
        options: [
            "var",
            "variable",
            "define",
            "letvar"
        ],
        correctAnswer: "var"
    },

    {
        title: "Which method converts JSON into a JavaScript object?",
        description: "Choose the correct JavaScript method.",
        difficulty: "Medium",
        topicName: "JavaScript",
        options: [
            "JSON.parse()",
            "JSON.stringify()",
            "JSON.convert()",
            "JSON.object()"
        ],
        correctAnswer: "JSON.parse()"
    },

    {
        title: "Which hook is used to manage state in React?",
        description: "Which React Hook is commonly used to add state to a functional component?",
        difficulty: "Easy",
        topicName: "React",
        options: [
            "useState",
            "useData",
            "useValue",
            "useComponent"
        ],
        correctAnswer: "useState"
    },

    {
        title: "What is the index of the first element in a JavaScript array?",
        description: "At which index does a JavaScript array begin?",
        difficulty: "Easy",
        topicName: "Arrays",
        options: [
            "0",
            "1",
            "-1",
            "Depends on the array"
        ],
        correctAnswer: "0"
    },

    {
        title: "Which data structure stores key-value pairs?",
        description: "Which JavaScript data structure is commonly used to store key-value pairs?",
        difficulty: "Easy",
        topicName: "Hashing",
        options: [
            "Map",
            "Array",
            "String",
            "Stack"
        ],
        correctAnswer: "Map"
    },

    {
        title: "Which technique uses two indices to solve array problems efficiently?",
        description: "Which problem-solving technique commonly uses a left and right pointer?",
        difficulty: "Easy",
        topicName: "Two Pointers",
        options: [
            "Two Pointers",
            "Recursion",
            "Binary Search",
            "Dynamic Programming"
        ],
        correctAnswer: "Two Pointers"
    }
];

const seedQuestions = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected");

        for (const questionData of questions) {
            const topic = await Topic.findOne({
                title: questionData.topicName
            });

            if (!topic) {
                console.log(`Topic not found: ${questionData.topicName}`);
                continue;
            }

            await Question.create({
                title: questionData.title,
                description: questionData.description,
                difficulty: questionData.difficulty,
                topic: topic._id,
                options: questionData.options,
                correctAnswer: questionData.correctAnswer
            });
        }

        console.log("Questions seeded successfully");

        await mongoose.connection.close();
    } catch (error) {
        console.error("Error seeding questions:", error);
        process.exit(1);
    }
};

seedQuestions();