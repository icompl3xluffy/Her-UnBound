import { Schema, model } from 'mongoose';
import categories from '../utils/categories.js';

const journalCategories = [...categories, "WildOne"];

const journalSchema = new Schema({
  caption: { type: String, required: true, trim: true, maxlength:100 },
  content: {type: String, trim: true, maxlength:7000 , required: true},
  category:{ type: String, required: true, enum:journalCategories},
  journey:{type: Schema.Types.ObjectId, ref: 'Journey'},
  owner: {  type: Schema.Types.ObjectId, ref: 'User', required: true }
},
{ timestamps: true }
);



const Journal = model('Journal', journalSchema);
export default Journal;