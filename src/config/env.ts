
import dotenv from "dotenv"
import type { SignOptions } from "jsonwebtoken"
import path from "path"


dotenv.config({
  path: path.join(process.cwd(), ".env")
})


const config = {
  connectionString : process.env.CONNECTION_STRING,
  port: process.env.PORT,
  jwtSecret: process.env.JWT_SECRET as string,
  refreshSecret: process.env.REFRESH_SECRET as string,
  refreshTokenExpire: process.env.REFRESH_TOKEN_EXPIRES_IN as NonNullable<SignOptions["expiresIn"]>,
  accessTokenExpire: process.env.ACCESS_TOKEN_EXPIRES_IN as NonNullable<SignOptions["expiresIn"]>
}


export default config