// import json-server
const JSONServer = require('json-server');


// create server for running json file
const carFixServer = JSONServer.create();

// import db.json
const router = JSONServer.router("db.json");

// create middleware
const middleware = JSONServer.defaults();

// define port to run the app
const PORT = 3000;

// use middleware
carFixServer.use(middleware);

// define routes for client request
carFixServer.use(router);

// run server for client request
carFixServer.listen(PORT, () => {
  console.log(`🚀 CarFixServer started at port: ${PORT} and waiting for client requests...`);
});
