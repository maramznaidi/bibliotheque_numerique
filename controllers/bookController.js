const Book = require("../models/book");

// GET books (search)
exports.getBooks = async (req, res) => {
  const { title, category } = req.query;
  const query = {};

  if (title) query.title = { $regex: title, $options: "i" };
  if (category) query.category = category;

  try {
    const books = await Book.find(query);
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET book by id
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ msg: "Book not found" });

    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};