const {Pool} = require('pg');

//note: all following variables should be taken from the environament
//but are hardwired replace 
module.exports = new Pool({
    host: "localhost", // or wherever the db is hosted
    user: "<role_name>",
    database: "top_users",
    password: "<role_password>",
    port: 5432, // The default port

  //when working with a hosted database
  //its likely a connection url is used like so:
   // connectionString: "postgresql://<role_name>:<role_password>@localhost:5432/top_users"
});