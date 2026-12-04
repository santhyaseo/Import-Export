import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

const dbName = process.env.DB_NAME || 'freelax_international';
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD !== undefined ? process.env.DB_PASSWORD : '';
const dbHost = process.env.DB_HOST || 'localhost';
const dbPort = process.env.DB_PORT || 3306;

export const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
  host: dbHost,
  port: Number(dbPort),
  dialect: 'mysql',
  logging: false, // set to console.log to see raw SQL queries
  pool: {
    max: 10,
    min: 0,
    acquire: 10000,
    idle: 10000,
  },
});

let isSqlConnected = false;

export const connectSQL = async () => {
  try {
    await sequelize.authenticate();
    isSqlConnected = true;
    console.log(`🐬 MySQL Database Connected successfully: ${dbHost}:${dbPort}/${dbName}`);
    
    // Auto sync tables in development
    await sequelize.sync({ alter: true });
    console.log(`✅ All SQL Tables synchronized (Categories, Products, Blogs, Leads, Home, Schemas, Users).`);
    return true;
  } catch (error) {
    isSqlConnected = false;
    console.warn(`⚠️ MySQL Connection attempt failed: ${error.message}`);
    console.warn(`🚀 Running in Smart Hybrid Mode: Reads & writes are active and auto-syncing to local store until MySQL is started.`);
    return false;
  }
};

export const getSQLStatus = () => isSqlConnected;
