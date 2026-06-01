const BASE_URL =
  "http://172.20.10.7:3000/api";

export const loginUser =
async (
  email: string,
  password: string
) => {

  const response =
    await fetch(
      `${BASE_URL}/auth/login`,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

  return response.json();
};

export const registerUser =
async (
  name: string,
  email: string,
  password: string
) => {

  const response =
    await fetch(
      `${BASE_URL}/auth/register`,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      }
    );

  const data =
    await response.json();

  console.log(
    "REGISTER RESPONSE:",
    data
  );

  if (!response.ok) {
    throw new Error(
      data.message ||
      "Register gagal"
    );
  }

  return data;
};