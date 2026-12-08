const config = require('../config');
const faker = require('faker');

const MongoClient = require('mongodb').MongoClient;
const url = config.MONGODB_URI;

module.exports.run = function(){


  //seeder
  for (let index = 1; index < 10; index++) {
      (async () => {
          const client = await MongoClient.connect(url);
          try {
              var dbo = client.db(config.MONGODB_DB_NAME);
              var myobj = { name: faker.name.findName(), email: faker.internet.email(),password:faker.internet.password() };
              await dbo.collection("customers").insertOne(myobj);
              console.log("document inserted");
          } finally {
              await client.close();
          }
      })().catch(err => { throw err; });
  }

}
