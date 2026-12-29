
import api from "../src/api";


export interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

export const getUsers = (): Promise<User[]> => {
  return api("/api/users");
};

export const createUser = (data: {
  username: string;
  email: string;
  password: string;
}) => {
  return api("/api/users", {
    method: "POST",
    body: JSON.stringify(data),
  });
};
