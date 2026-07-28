var mongoose = require('mongoose');

const connectionString = process.env.CONNECTION_STRING.toString();

mongoose.connect(connectionString).then(() => {
    console.log("Connected to Mongo DB");
}).catch((error) => {
    console.log("Error in connecting DB "+error);
})

module.exports = mongoose;