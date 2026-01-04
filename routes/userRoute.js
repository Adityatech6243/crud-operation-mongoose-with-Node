//definig the routes and mapping to the appropriate with controller method for user related operation  

const express= require('express');

const { fetch ,saveUser, showusers , updateUser ,deleteUser } = require('../controller/userController.js');

const route= express.Router();

route.post('/create', saveUser);
route.get('/fetch',fetch);
route.get('/users',showusers);
route.put('/update/:id', updateUser);
route.delete('/delete/:id' , deleteUser)

module.exports = route;