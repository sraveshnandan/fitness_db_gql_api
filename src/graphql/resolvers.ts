import {
  GetBodyPartExercises,
  GetTargetMuscleExercises,
  getAllBodypart,
  getAllEqupmentList,
  getAllTargetMuscles,
  getEquipmentExercises,
  getExercises,
  seedExercises,
} from "../service/exercise_service";
import { StatusInfo } from "../utils";

export const resolvers = {
  Query: {
    // system status check
    status: async (_, { secret }) => {
      return StatusInfo(secret);
    },
    exercises: async (_, { limit }) => {
      return await getExercises(limit);
    },
    bodyparts: async () => {
      return await getAllBodypart();
    },
    equipments: async () => {
      return await getAllEqupmentList();
    },
    targetMuscles: async () => {
      return await getAllTargetMuscles();
    },
    exerciseByBodyPart: async (_, { limit, bodyPart }) => {
      return await GetBodyPartExercises(limit, bodyPart);
    },
    exerciseByEquipment: async (_, { limit, equipment }) => {
      return await getEquipmentExercises(limit, equipment);
    },
    exerciseByTargetMuscles: async (_, { limit, target }) => {
      return await GetTargetMuscleExercises(limit, target);
    },
  },
  Mutation: {
    seedexercises: async (_, { secret }) => {
      return await seedExercises(secret);
    },
  },
};
