import api from "./api";
import { DashboardData } from "../types";

export const fetchDashboard = (month?: number, year?: number) =>
  api
    .get<{ data: DashboardData }>("/dashboard", { params: { month, year } })
    .then((r) => r.data.data);
