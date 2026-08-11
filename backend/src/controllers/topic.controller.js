const Topic = require("../models/Topic");

// Get all topics
const getAllTopics = async (req, res) => {
    try {
        const topics = await Topic.find().sort({ order: 1 });

        res.status(200).json(topics);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch topics"
        });
    }
};

// Get topics by category
const getTopicsByCategory = async (req, res) => {
    try {
        const topics = await Topic.find({
            category: req.params.category
        }).sort({ order: 1 });

        res.status(200).json(topics);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch topics"
        });
    }
};

// Get single topic
const getTopicById = async (req, res) => {
    try {
        const topic = await Topic.findById(req.params.id);

        if (!topic) {
            return res.status(404).json({
                message: "Topic not found"
            });
        }

        res.status(200).json(topic);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch topic"
        });
    }
};

module.exports = {
    getAllTopics,
    getTopicsByCategory,
    getTopicById
};