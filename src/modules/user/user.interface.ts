

export interface IUser{
  name: string,
  email: string,
  password: string,
  age: number,
  role: "admin" | "moderator" | "user",
  is_active: boolean
}



