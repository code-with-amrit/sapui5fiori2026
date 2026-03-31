//Reusing the module which we got from the npmjs.com
//free open source and it will help us to create a server
const express = require('express');

//intialize a web server application the module we got
const app = express();

//exposing an entire folder from our server
app.use(express.static('webapp')); //middleware


//register the end point and the callback function to handle the request
app.get('/', (request, response) => {
    response.send('Hello Coders, Welcome to Amrit Trainings on Ui5');
});


// employee end point to show the employee details
app.get('/employee', (request, response) => {
    response.send({
        name: 'Abhishek Singh',
        age: 30,
        designation: 'Software Engineer',
        company: 'Amrit Trainings'
    })
});


//start the web server and listen to the port 3000
app.listen(3000, () => {
    console.log('Server is running on port 3000, and press Ctrl + C to stop it');
});