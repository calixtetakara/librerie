const Book = require('../models/Book');

const getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find().populate('owner', 'email role');
    res.json({ success: true, count: books.length, data: books });
  } catch (err) {
    next(err);
  }
};

const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id).populate('owner', 'email role');
    if (!book) return res.status(404).json({ message: 'Livre non trouvé' });
    res.json({ success: true, data: book });
  } catch (err) {
    next(err);
  }
};

const createBook = async (req, res, next) => {
  try {
    const { title, author, isbn, description } = req.body;
    const book = await Book.create({
      title,
      author,
      isbn,
      description,
      owner: req.user.id,
    });
    res.status(201).json({ success: true, data: book });
  } catch (err) {
    next(err);
  }
};

const updateBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Livre non trouvé' });

    const isAdmin = req.user.role === 'admin';
    const isOwner = book.owner.toString() === req.user.id;
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Non autorisé' });
    }

    const { title, author, isbn, description } = req.body;
    const updated = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, isbn, description },
      { new: true, runValidators: true }
    );
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Livre non trouvé' });

    const isAdmin = req.user.role === 'admin';
    const isOwner = book.owner.toString() === req.user.id;
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Non autorisé' });
    }

    await book.deleteOne();
    res.json({ success: true, message: 'Livre supprimé' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};