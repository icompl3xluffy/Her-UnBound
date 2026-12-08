import TinyAction from '../models/TinyAction.js';
import Journey from '../models/Journey.js';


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

//Post 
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

// GET 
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

// PUT 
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

// deleting 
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

