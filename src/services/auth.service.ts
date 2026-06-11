import api from "./api";

export interface LoginRequest {
  email: string;
  password: string;
}

export async function login(
  data: LoginRequest
) {

  console.log(
    "LOGIN REQUEST",
    data
  );

  const response =
    await api.post(
      "/auth/login",
      data
    );

  console.log(
    "LOGIN RESPONSE",
    response.data
  );

  return response.data;
}