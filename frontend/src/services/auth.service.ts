import api from "./api";

export const register = (payload: {
  email: string;
  password: string;
  name?: string;
}) => api.post("/auth/register", payload).then((r) => r.data);

export const login = (payload: { email: string; password: string }) =>
  api.post("/auth/login", payload).then((r) => r.data);
