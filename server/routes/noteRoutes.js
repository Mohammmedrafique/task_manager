const express = require("express");
const {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");
const authMiddleware = require("../middleware/authmiddleware");

const router = express.Router();

router.use(authMiddleware);

router.post("/create", createNote);
router.get("/", getNotes);
router.get("/:noteID", getNoteById);
router.patch("/update/:noteID", updateNote);
router.delete("/delete/:noteID", deleteNote);

module.exports = router;
