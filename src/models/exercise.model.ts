import { Document, Schema, model } from "mongoose";

export interface IExcercise extends Document {
  name: string;
  target: string;
  media: {
    public_id: string;
    url: string;
  };
  bodyPart: string;
  equipment: string;
  secondaryMuscles: string[];
  instructions: string[];
}
const ExerciseSchema = new Schema<IExcercise>(
  {
    name: {
      type: String,
      required: [true, "Exercise name is required."],
    },
    target: {
      type: String,
      required: [true, "Exercise target is required."],
    },
    media: {
      pulic_id: String,
      url: String,
    },
    bodyPart: {
      type: String,
      required: [true, "Exercise bodyPart is required."],
    },
    equipment: {
      type: String,
      required: [true, "Exercise equipment is required."],
    },
    secondaryMuscles: [{ type: String }],
    instructions: [{ type: String }],
  },
  { timestamps: true }
);

const Exercise = model("Exercise", ExerciseSchema);

export { Exercise };
