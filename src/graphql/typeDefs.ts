export const typeDefs = `#graphql
scalar Boolean
scalar UnSignedInt
scalar DateTime
scalar Number

# System Status Type
type SytemUser {
  uid:Int,
  gid:Int
  username:String
  homedir:String
  shell:String
}
type NetWork {
  address:String
  netmask:String
  family:String
  mac:String
  internal:Boolean
  cidr:UnSignedInt
}
type Status {
  os: String,
  arch: String,
  platform: String,
  release: String,
  machine: String,
  memory: UnSignedInt,
  uptime: UnSignedInt,
  user:SytemUser
  network:NetWork
}


type media{
  public_id:String,
  url:String
}

type Exercise {
  _id:String,
  name: String,
  target: String,
  media: media
  bodyPart: String,
  equipment: String,
  secondaryMuscles: [String],
  instructions: [String],
  createdAt:DateTime,
  updatedAt:DateTime
}


type Query {
  status(secret:String!):Status
  exercises(limit:Int):[Exercise]
  bodyparts:[String]
  equipments:[String]
  targetMuscles:[String]
  exerciseByBodyPart(limit:Int,bodyPart:String!):[Exercise]
  exerciseByEquipment(limit:Int,equipment:String!):[Exercise]
  exerciseByTargetMuscles(limit:Int,target:String!):[Exercise]


}

type Mutation{
  seedexercises(secret:String!):String
}



`;
