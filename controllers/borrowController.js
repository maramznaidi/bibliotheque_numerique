const Borrow = require("../models/Borrow");
const Book = require("../models/book");

// borrow book
exports.borrowBook = async (req, res) => {
  const { bookId } = req.body;

  try {
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ msg: "Book not found" });
    if (!book.available)
      return res.status(400).json({ msg: "Book not available" });

    const borrow = new Borrow({
      userId: req.user.id,
      bookId,
    });

    book.available = false;

    await book.save();
    await borrow.save();

    res.json(borrow);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// return book
exports.returnBook = async (req, res) => {
  try {
    const borrow = await Borrow.findById(req.params.id);
    if (!borrow)
      return res.status(404).json({ msg: "Borrow not found" });

    if (borrow.returned)
      return res.status(400).json({ msg: "Already returned" });

    borrow.returned = true;
    borrow.returnDate = new Date();

    const book = await Book.findById(borrow.bookId);
    book.available = true;

    await borrow.save();
    await book.save();

    res.json(borrow);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get my borrows
exports.getMyBorrows = async (req, res) => {
  try {
    const borrows = await Borrow.find({
      userId: req.user.id,
    }).populate("bookId");

    res.json(borrows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};