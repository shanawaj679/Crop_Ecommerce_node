import mysql2 from "mysql2/promise";
import dotenv from "dotenv"
dotenv.config();



const pool = mysql2.createPool({
  host: process.env.host || "gateway01.ap-northeast-1.prod.aws.tidbcloud.com",
  port: Number(process.env.port) || 4000,
  user: process.env.user || "39tDMB2tQxrzQjt.root",
  password: process.env.password,
  database: process.env.database || "crop_ecommerce",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
   ssl: {
    minVersion: "TLSv1.2",
    rejectUnauthorized: true,
  },
 
});

export default pool;
