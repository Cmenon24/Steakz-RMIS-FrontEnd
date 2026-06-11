import api from "./api";

export async function getUsers() {

  const response =
    await api.get("/users");

  return response.data;
}

export async function createUser(
  data: any
) {
  const response =
    await api.post(
      "/users",
      data
    );

  return response.data;
}

export async function updateUserStatus(
  id: string,
  isActive: boolean
) {

  const response =
    await api.patch(
      `/users/${id}/status`,
      {
        isActive
      }
    );

  return response.data;
}

export async function resetUserPassword(
  id: string,
  newPassword: string
) {

  const response =
    await api.patch(
      `/users/${id}/reset-password`,
      {
        newPassword
      }
    );

  return response.data;
}