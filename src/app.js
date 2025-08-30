const compression = require('compression');
const express = require('express');
const { default: helmet } = require('helmet');
const morgan = require('morgan');
const app = express();

// initialize middleware
app.use(morgan('dev')); 
app.use(helmet()); 
app.use(compression()); 

//init db

//initialize routes
app.get('/', (req, res, next) => {
  return res.status(200).json({ message: "Welcome to the API" });
});

//handling errors


module.exports = app