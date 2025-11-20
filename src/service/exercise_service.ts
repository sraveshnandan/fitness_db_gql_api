import { GraphQLError } from "graphql";
import { Exercise } from "../models/exercise.model";

//seeding the database can be updated in future
const seedExercises = async (secret: string) => {
  try {
    const exercises = await Exercise.find();
    if (exercises.length > 0) {
      return `Database is already seeded with: ${exercises.length} Documents.`;
    } else {
      return "This task is not issued by admin.";
    }
  } catch (error) {
    return new GraphQLError(error.message);
  }
};

//getting all exercises according to limit
const getExercises = async (limit = 10) => {
  try {
    console.log("user requested limit for exercises", limit);
    if (limit === 0) {
      limit = 10;
    }
    const allexercises = await Exercise.find({}).limit(limit);
    if (allexercises.length === 0) {
      return new GraphQLError("No exercises data yet.");
    }
    return allexercises;
  } catch (error) {
    return new GraphQLError(error.message);
  }
};

//getting all  bodypart
const getAllBodypart = async () => {
  try {
    const allBodyParts = await Exercise.distinct("bodyPart");
    if (allBodyParts.length === 0) {
      return new GraphQLError("No body parts data yet.");
    }
    return allBodyParts;
  } catch (error) {
    return new GraphQLError(error.message);
  }
};

// getting all target muscles list

const getAllTargetMuscles = async () => {
  try {
    const alltagetmuscles = await Exercise.distinct("target");
    if (alltagetmuscles.length === 0) {
      return new GraphQLError("No body parts data yet.");
    }
    return alltagetmuscles;
  } catch (error) {
    return new GraphQLError(error.message);
  }
};

// getting all equipment lists

const getAllEqupmentList = async () => {
  try {
    const allequipments = await Exercise.distinct("equipment");
    if (allequipments.length === 0) {
      return new GraphQLError("No body parts data yet.");
    }
    return allequipments;
  } catch (error) {
    return new GraphQLError(error.message);
  }
};

// getting all exercises accourding to bodyparts

const GetBodyPartExercises = async (limit = 10, bodyPart: string) => {
  try {
    console.log(
      `user requested limit for  exercises for body part ${bodyPart} is ${limit} `
    );
    if (limit === 0) {
      limit = 10;
    }
    const allexercises = await Exercise.find({ bodyPart: bodyPart }).limit(
      limit
    );
    if (allexercises.length === 0) {
      return new GraphQLError("No exercises data yet.");
    }
    return allexercises;
  } catch (error) {
    return new GraphQLError(error.message);
  }
};

// geting all exercises accourding to taget muscle

const GetTargetMuscleExercises = async (limit = 10, target: string) => {
  try {
    console.log(
      `user requested limit for  exercises for target muscle  ${target} is ${limit} `
    );
    if (limit === 0) {
      limit = 10;
    }
    const allexercises = await Exercise.find({ target: target }).limit(limit);
    if (allexercises.length === 0) {
      return new GraphQLError("No exercises data yet.");
    }
    return allexercises;
  } catch (error) {
    return new GraphQLError(error.message);
  }
};

// getting all exercises according to equipment
const getEquipmentExercises = async (limit = 10, equipment: string) => {
  try {
    console.log(
      `user requested limit for  exercises for equipment ${equipment} is ${limit} `
    );
    if (limit === 0) {
      limit = 10;
    }
    const allequipmentexercises = await Exercise.find({
      equipment: equipment,
    }).limit(limit);
    if (allequipmentexercises.length === 0) {
      return new GraphQLError("No exercises data yet.");
    }
    return allequipmentexercises;
  } catch (error) {
    return new GraphQLError(error.message);
  }
};

export {
  seedExercises,
  getExercises,
  getAllEqupmentList,
  getAllTargetMuscles,
  getEquipmentExercises,
  getAllBodypart,
  GetBodyPartExercises,
  GetTargetMuscleExercises,
};
