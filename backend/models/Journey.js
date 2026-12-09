import { Schema, model } from 'mongoose';
import categories from '../utils/categories.js';

const journeySchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength:100 },
  description: {type: String, trim: true, maxlength:500},
  category:{ type: String, required: true, enum: categories},
    // Someday -> Blooming -> Bloomed, same idea as TinyAction
  status: {type: String,enum: ['Someday', 'Blooming', 'Bloomed'], default: 'Someday'},
  owner: {  type: Schema.Types.ObjectId, ref: 'User', required: true },
},
{ timestamps: true }
);



const Journey = model('Journey', journeySchema);
export default Journey;