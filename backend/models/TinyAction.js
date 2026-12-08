import { Schema, model } from 'mongoose';

const tinyActionSchema = new Schema({
    title: { type: String, required: true, trim: true, maxlength:100 },
    description: {type: String, trim: true, maxlength:500},
    mode:{ type: String, enum: ['Cloud', 'DayDream', 'Main-Character', 'Hermit']},
    status:{type: String,enum: ['Someday', 'Blooming', 'Bloomed'], default: 'Someday' },
    journey:{type: Schema.Types.ObjectId, ref: 'Journey', required: true},
    owner: {  type: Schema.Types.ObjectId, ref: 'User', required: true }
},
{ timestamps: true }
);



const TinyAction = model('TinyAction', tinyActionSchema);
export default TinyAction;