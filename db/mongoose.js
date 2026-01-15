const mongoose = require('mongoose');
require('dotenv').config();

// Provide your MongoDB Atlas connection string
// Make sure to connect to the DB named 2025b_final_sid

const MONGODB_CONNECTION_STRING = 'mongodb+srv://s3616599_db_user:i6TytlQHSTLPb4GE@cluster0.o7albpp.mongodb.net/2025b_final_s3616599?appName=Cluster0';

mongoose.connect(MONGODB_CONNECTION_STRING)
        .then(() => {console.log("Connected to MongoDB Atlas")})
        .catch(error => {console.error(error)});

module.exports = mongoose;
