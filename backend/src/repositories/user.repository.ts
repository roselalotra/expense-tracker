import User, { IUser } from "../models/User";

export const createUser = async (payload: Partial<IUser>) => {
  const user = new User(payload);
  return user.save();
};

export const findByEmail = (email: string) => User.findOne({ email });
export const findById = (id: string) => User.findById(id);
