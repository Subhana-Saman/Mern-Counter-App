// let express =require('express');
// let app = express()

// app.get('/',(req,res)=>{
//     res.send('Hello World')
// })

// app.get('/about',(req,res)=>{
//     res.send('this is about page')
// })

// app.get('/contact',(req,res)=>{
//     res.send('this is contact page')
// })

// app.listen(3000,()=>{
//     console.log('http://localhost:3000')
// })

const express = require('express')
const cors = require('cors')
require('./db')

const Counter = require('./models/Counter')


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // serve frontend

// Get Counter
app.get("/get", function(req, res) {
  Counter.findOne().then(function(data) {
    if (!data) {
      Counter.create({ value: 0 }).then(function(newData) {
        res.json(newData);
      });
    } else {
      res.json(data);
    }
  });
});

// Increment
app.post("/increment", function(req, res) {
  Counter.findOne().then(function(data) {
    data.value = data.value + 1;
    data.save().then(function(updated) {
      res.json(updated);
    });
  });
});

// Decrement
app.post("/decrement", function(req, res) {
  Counter.findOne().then(function(data) {
    data.value = data.value - 1;
    data.save().then(function(updated) {
      res.json(updated);
    });
  });
});

// Reset
app.post("/reset", function(req, res) {
  Counter.findOne().then(function(data) {
    data.value = 0;
    data.save().then(function(updated) {
      res.json(updated);
    });
  });
});

app.listen(3000, function() {
  console.log("http://localhost:3000");
});
