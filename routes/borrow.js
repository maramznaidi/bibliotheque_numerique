const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

const {
  borrowBook,
  returnBook,
  getMyBorrows,
} = require("../controllers/borrowController");

router.post("/", auth, borrowBook);
router.put("/return/:id", auth, returnBook);
router.get("/my", auth, getMyBorrows);

module.exports = router;