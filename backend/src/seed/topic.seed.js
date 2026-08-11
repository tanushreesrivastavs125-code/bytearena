const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Topic = require("../models/Topic");

dotenv.config();

const topics = [
    {
        title: "HTML",
        description: "Learn the structure and fundamentals of modern web pages.",
        category: "frontend",
        difficulty: "beginner",
        order: 1
    },
    {
        title: "CSS",
        description: "Learn how to style, design and build responsive web pages.",
        category: "frontend",
        difficulty: "beginner",
        order: 2
    },
    {
        title: "JavaScript",
        description: "Learn programming fundamentals and make web pages interactive.",
        category: "frontend",
        difficulty: "beginner",
        order: 3
    },
    {
        title: "React",
        description: "Learn how to build modern user interfaces using React.",
        category: "frontend",
        difficulty: "intermediate",
        order: 4
    },
    {
        title: "Arrays",
        description: "Learn array fundamentals and solve problems using arrays.",
        category: "dsa",
        difficulty: "beginner",
        order: 1
    },
    {
        title: "Strings",
        description: "Learn string manipulation and common string problem-solving techniques.",
        category: "dsa",
        difficulty: "beginner",
        order: 2
    },
    {
        title: "Hashing",
        description: "Learn how hash maps and sets help solve problems efficiently.",
        category: "dsa",
        difficulty: "intermediate",
        order: 3
    },
    {
        title: "Two Pointers",
        description: "Learn the two-pointer technique for solving array and string problems.",
        category: "dsa",
        difficulty: "intermediate",
        order: 4
    }
];

const seedTopics = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected");

        await Topic.deleteMany();

        await Topic.insertMany(topics);

        console.log("Topics seeded successfully");

        await mongoose.connection.close();

        process.exit(0);
    } catch (error) {
        console.error("Error seeding topics:", error);

        process.exit(1);
    }
};

seedTopics();