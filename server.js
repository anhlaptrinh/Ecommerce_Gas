const app = require("./src/app");

const PORT = 3000;
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${server.address().port}`);
});

process.on('SIGINT', () => {
  
  server.close(() => {
    console.log("Server has been shut down.");
    process.exit(0);
  });
});