const express = require("express");

const {
    getAllTopics,
    getTopicsByCategory,
    getTopicById
} = require("../controllers/topic.controller");

const router = express.Router();

router.get("/", getAllTopics);

router.get("/category/:category", getTopicsByCategory);

router.get("/:id", getTopicById);

module.exports = router;