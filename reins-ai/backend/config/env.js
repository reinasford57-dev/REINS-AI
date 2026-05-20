const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  PORT: process.env.PORT || 3000,
  JWT_SECRET: process.env.JWT_SECRET || 'defaultsecret',
  DATABASE_PATH: process.env.DATABASE_PATH || './database.sqlite',
  HUGGINGFACE_API_KEY: process.env.HUGGINGFACE_API_KEY,
  OLLAMA_BASE_URL: process.env.OLLAMA_BASE_URL || 'http://localhost:11434'
};
