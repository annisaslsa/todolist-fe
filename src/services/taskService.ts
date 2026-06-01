const BASE_URL =
  "http://172.20.10.11:3000/api";

export const getTasks =
async (token:string)=>{

  const response =
  await fetch(
    `${BASE_URL}/tasks`,
    {
      headers:{
        Authorization:
        `Bearer ${token}`
      }
    }
  );

  return response.json();
};

export const createTask =
async (
  task:any,
  token:string
)=>{

  const response =
  await fetch(
    `${BASE_URL}/tasks`,
    {
      method:"POST",

      headers:{
        "Content-Type":
        "application/json",

        Authorization:
        `Bearer ${token}`
      },

      body:JSON.stringify(task)
    }
  );

  return response.json();
};

export const updateTask =
async (
  id:number,
  task:any,
  token:string
)=>{

  const response =
  await fetch(
    `${BASE_URL}/tasks/${id}`,
    {
      method:"PUT",

      headers:{
        "Content-Type":
        "application/json",

        Authorization:
        `Bearer ${token}`
      },

      body:JSON.stringify(task)
    }
  );

  return response.json();
};

export const deleteTask =
async (
  id:number,
  token:string
)=>{

  const response =
  await fetch(
    `${BASE_URL}/tasks/${id}`,
    {
      method:"DELETE",

      headers:{
        Authorization:
        `Bearer ${token}`
      }
    }
  );

  return response.json();
};