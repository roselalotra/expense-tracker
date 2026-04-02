import { findById } from "../repositories/user.repository";

export const getProfile = async (userId: string) => {
  const user = await findById(userId);
  if (!user) throw { status: 404, message: "User not found" };
  return {
    id: user._id,
    email: user.email,
    name: user.name,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};
