const config = {
  backend: {
    host: "localhost",
    port: 8082,
  },
  frontend: {
    host: "localhost",
    port: 5173,
  },
  database: {
    name: "bionic",
    host: "localhost",
    port: 27017,
    collection: "Sensor",
  },
};

module.exports = {
  config,
};
