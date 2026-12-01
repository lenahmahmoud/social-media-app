import mongoose from "mongoose";

export const validateRequiredFields = (...rest) => {
  let isEmpty = false;
  rest.forEach((field) => {
    if (!field) {
      isEmpty = true;
    }
  });

  return isEmpty;
};

export const validateObjectId =(id)=>{
  return mongoose.Types.ObjectId.isValid(id)

} 