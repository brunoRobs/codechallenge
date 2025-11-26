const axios = require("axios");

setInterval(() => {
  const data = {
    serial: "123456789",
    type: Math.floor(Math.random() * (5 - 1 + 1)) + 1,
    checked: false,
    deviceType: Math.floor(Math.random() * (5 - 1 + 1)) + 1,
  };

  console.log("SendData", data);

  axios
    .post("http://localhost:8082/alarm", data)
    .then((res) => {
      console.log(`statusCode: ${res.status}`);
      console.log(res);
    })
    .catch((error) => {
      console.error(error);
    });
}, 5000);

const express = require("express");
const cors = require("cors");
const { router } = require("./routes/routes");
const { config } = require("../config");

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: `http://${config.frontend.host}:${config.frontend.port}`,
    methods: ["GET"],
    allowedHeaders: ["Content-Type"],
    credentials: true,
  })
);

app.use(router);

app.listen(config.backend.port, config.backend.host, () => {
  console.log(
    `Server initialized on address ${config.backend.host}:${config.backend.port}`
  );
});
