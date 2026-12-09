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
export const  createJourney = async (req, res) => {
   
  try {
    const {name, description, category} =req.body
    const journey = await Journey.create({
      name,
      description,
      category,
      owner: req.user._id,
    });
    res.status(201).json(journey);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET all
export const getJourneys = async (req, res) => {
  try {
    const journeys = await Journey.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(journeys);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
// GET one 
export const getJourney = async (req, res) => {
  try {
    const journey = await getOwnedJourney(req.params.id, req.user._id, res);
    if (!journey) return;
    res.json(journey);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT 
export const  updateJourney = async (req, res) => {
  try {
    
    const journey = await getOwnedJourney(req.params.id, req.user._id, res);
    if (!journey) return;

    const { name, description, category } = req.body;
    if (req.body.name!== undefined) journey.name= req.body.name;
    if (req.body.description !== undefined) journey.description = req.body.description;
    if (req.body.category !== undefined) journey.category = req.body.category;
    if (req.body.status !== undefined) journey.status = req.body.status;

    await journey.save();
    res.json(journey);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// deleting 
export const  deleteJourney = async (req, res) => {
  try {

    const journey = await getOwnedJourney(req.params.id, req.user._id, res);
    if (!journey) return;

    await TinyAction.deleteMany({ journey: journey._id });
    await journey.deleteOne();

  
    res.json({ message: 'Journey Deleted.' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};