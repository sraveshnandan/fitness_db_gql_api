
# Fitness Data API

Welcome to the Fitness API! This API provides access to a wide range of exercises, including detailed information on body parts, target muscles, equipment, and instructions.

## Description

The Fitness API is a comprehensive GraphQL API that provides access to a database of over 1,000 exercises. It allows users to explore exercises based on body parts, target muscles, and equipment, and provides detailed instructions and media for each exercise.

## Queries

### Get Exercises

Returns a list of exercises.

```graphql
query GetExercises($limit: Int) {
  exercises(limit: $limit) {
    _id
    name
    equipment
    target
    media {
      url
    }
  }
}
```

### Get All Body Parts

Returns a list of all available body parts.

```graphql
query GetallBodyPart {
  bodyparts
}
```

### Get All Target Muscles

Returns a list of all available target muscles.

```graphql
query GetallTargetMuscles {
  targetMuscles
}
```

### Get All Equipments

Returns a list of all available equipments.

```graphql
query GetallEquipments {
  equipments
}
```

### Get Exercises By Body Part

Returns exercises filtered by body part.

```graphql
query GetExercisesByBodyPart($limit: Int, $bodyPart: String!) {
  exerciseByBodyPart(limit: $limit, bodyPart: $bodyPart) {
    _id
    name
    equipment
    target
    bodyPart
    media {
      url
    }
    instructions
  }
}
```

### Get Exercises By Target Muscle

Returns exercises filtered by target muscle.

```graphql
query GetExercisesByTagetMuscle($limit: Int, $targetMuscle: String!) {
  exerciseByTargetMuscles(limit: $limit, target: $targetMuscle) {
    _id
    name
    equipment
    target
    bodyPart
    media {
      url
    }
    instructions
  }
}
```

### Get Exercises By Equipment

Returns exercises filtered by equipment.

```graphql
query GetExercisesByEquipment($limit: Int, $equipment: String!) {
  exerciseByEquipment(limit: $limit, equipment: $equipment) {
    _id
    name
    equipment
    target
    bodyPart
    media {
      url
    }
    instructions
  }
}
```

Enjoy your fitness journey with the Fitness API!
