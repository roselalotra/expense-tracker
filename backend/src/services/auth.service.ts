import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../config";
import { createUser, findByEmail } from "../repositories/user.repository";

export const register = async (
  email: string,
  password: string,
  name?: string,
) => {
  const existing = await findByEmail(email);
  if (existing) throw { status: 400, message: "Email already in use" };
  const hashed = await bcrypt.hash(password, 10);
  const user = await createUser({ email, password: hashed, name });
  const token = jwt.sign(
    { id: user._id.toString() },
    config.jwtSecret as jwt.Secret,
    { expiresIn: config.jwtExpiresIn as jwt.SignOptions["expiresIn"] },
  );
  return { user: { id: user._id, email: user.email, name: user.name }, token };
};

export const login = async (email: string, password: string) => {
  const user = await findByEmail(email);
  if (!user) throw { status: 401, message: "Invalid credentials" };
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) throw { status: 401, message: "Invalid credentials" };
  const token = jwt.sign(
    { id: user._id.toString() },
    config.jwtSecret as jwt.Secret,
    { expiresIn: config.jwtExpiresIn as jwt.SignOptions["expiresIn"] },
  );
  return { user: { id: user._id, email: user.email, name: user.name }, token };
};
