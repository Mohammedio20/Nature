const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: `./config.env` });

const app = require('./app');

// Connect to the database .
const port = process.env.PORT || 3000;
const DB = process.env.DATABASE_LOCAL;

mongoose
  .connect(DB, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: false,
    useUnifiedTopology: true
  })
  .then(async () => {
    // await Tour.collection.dropIndexes();
    console.log(`Database connection successful`);
  });
const server = app.listen(port, () => {
  console.log(`Listenning on port ${port}...`);
});
// ASYNC ERRORS
process.on('unhandledRejection', err => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
