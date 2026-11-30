import dotenv from 'dotenv'
dotenv.config()

export default {
  client: 'mysql2',
  connection:{
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE
  },
  migration:{
     directory: './database/migrations',
  },
  seeds:{
    directory: './database/seeds',

  }
}