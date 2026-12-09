import TinyAction from '../models/TinyAction.js';
import Journey from '../models/Journey.js';

// ther are 2 sets of each crud. one set are tinyActions created
// withthe journey 
// and the other is just tinyAction created as a stand 
// along based on mood. 

async function getOwnedJourney(journeyId, userId, res){
  
  const journey =await Journey.findById(journeyId);
  if (!journey) {
    res.status(404).json({ message: 'Journey not found.' });
    return null;
  }
  if (journey.owner.toString() !== userId) {
    res.status(403).json({ message: 'Not your Journey' });
    return null;
  }
  return journey;
}

//Post w/ journey
export const  createAction = async (req, res) => {
   
  try {
    const journey = await getOwnedJourney(req.params.journeyId, req.user._id, res);
    if (!journey) return;

    const {title, description, mode} =req.body
    const tinyAction = await TinyAction.create({
      title,
      description,
      mode,
      journey: journey._id,
      owner: req.user._id,
    });
    res.status(201).json(tinyAction);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// POST tinyAction Standalone
export const createMyAction = async (req, res) => {
  try {
    const { title, description, mode } = req.body;
    const action = await TinyAction.create({
      title,
      description,
      mode,
      owner: req.user._id,
    });
    res.status(201).json(action);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// GET  w/ journey
export const getActions = async (req, res) => {
  try {
    const journey = await getOwnedJourney(req.params.journeyId, req.user._id, res);
    if (!journey) return;

    const actions = await TinyAction.find({ journey: journey._id }).sort({ createdAt: -1 });
    res.json(actions);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// GET ( standAlong: tiny task only based on mood)
export const getMyActions = async (req, res) => {
  try {
    const actions = await TinyAction.find({ owner: req.user._id, journey: null }).sort({ createdAt: -1 });
    res.json(actions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// PUT w/ journey
export const  updateAction = async (req, res) => {
  try {
    
    const journey = await getOwnedJourney(req.params.journeyId, req.user._id, res);
    if (!journey) return;

    const action = await TinyAction.findOne({ _id: req.params.id, journey: journey._id });
    if (!action) return res.status(404).json({ message: ' Action not found.' }); 

    const { title, description, mode, status } = req.body;
    if (req.body.title !== undefined) action.title = req.body.title;
    if (req.body.description !== undefined) action.description = req.body.description;
    if (req.body.status !== undefined) action.status = req.body.status;
    if (req.body.mode !== undefined) action.mode = mode;

    await action.save();
    res.json(action);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// PUT tineyAction stand alone
export const updateMyAction = async (req, res) => {
  try {
    const action = await TinyAction.findOne({ _id: req.params.id, owner: req.user._id, journey: null });
    if (!action) return res.status(404).json({ message: 'Action not found.' });

    const { title, description, mode, status } = req.body;
    if (title !== undefined) action.title = title;
    if (description !== undefined) action.description = description;
    if (mode !== undefined) action.mode = mode;
    if (status !== undefined) action.status = status;

    await action.save();
    res.json(action);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// deleting w/ journey
export const  deleteAction = async (req, res) => {
  try {

    const journey = await getOwnedJourney(req.params.journeyId, req.user._id, res);
    if (!journey) return;

    const action = await TinyAction.findOneAndDelete({ _id: req.params.id, journey: journey._id });
    if (!action) return res.status(404).json({ message: 'Action not found.' });

  
    res.json({ message: 'Action deleted.' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// DELETE
export const deleteMyAction = async (req, res) => {
  try {
    const action = await TinyAction.findOneAndDelete({ _id: req.params.id, owner: req.user._id, journey: null });
    if (!action) return res.status(404).json({ message: 'Action not found.' });

    res.json({ message: 'Action deleted.' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET /api/bloom -> all of THIS user's Bloomed journeys and tiny actions
export const getBloomed = async (req, res) => {
  try {
    const journeys = await Journey.find({ owner: req.user._id, status: 'Bloomed' });
    const actions = await TinyAction.find({ owner: req.user._id, status: 'Bloomed' });
    res.json({ journeys, actions });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
