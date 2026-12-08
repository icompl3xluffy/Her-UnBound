import Journal from '../models/journal.js';

// Finds one entry and checks it's hers
async function getOwnedEntry(entryId, userId, res) {
  const entry = await Journal.findById(entryId);
  if (!entry) {
    res.status(404).json({ message: 'Entry not found.' });
    return null;
  }
  if (entry.owner.toString() !== userId) {
    res.status(403).json({ message: 'Not your entry.' });
    return null;
  }
  return entry;
}

// GET all (optional ?category=)
export const getEntries = async (req, res) => {
  try {
    const filter = { owner: req.user._id };
    if (req.query.category) filter.category = req.query.category;

    const entries = await Journal.find(filter).sort({ createdAt: -1 });
    res.json(entries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET one
export const getEntry = async (req, res) => {
  try {
    const entry = await getOwnedEntry(req.params.id, req.user._id, res);
    if (!entry) return;
    res.json(entry);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// POST
export const createEntry = async (req, res) => {
  try {
    const { caption, content, category } = req.body;
    const entry = await Journal.create({
      caption,
      content,
      category,
      owner: req.user._id,
    });
    res.status(201).json(entry);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT
export const updateEntry = async (req, res) => {
  try {
    const entry = await getOwnedEntry(req.params.id, req.user._id, res);
    if (!entry) return;

    const { caption, content, category } = req.body;
    if (caption !== undefined) entry.caption = caption;
    if (content !== undefined) entry.content = content;
    if (category !== undefined) entry.category = category;

    await entry.save();
    res.json(entry);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE
export const deleteEntry = async (req, res) => {
  try {
    const entry = await getOwnedEntry(req.params.id, req.user._id, res);
    if (!entry) return;

    await entry.deleteOne();
    res.json({ message: 'Entry deleted.' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};