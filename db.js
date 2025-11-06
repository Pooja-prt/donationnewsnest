module.exports = {
  database: process.env.MONGODB_URI || 'mongodb://localhost:27017/newsnest',
  secret: process.env.JWT_SECRET || 'your-secret-key'
};