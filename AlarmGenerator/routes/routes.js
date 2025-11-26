const router = require("express").Router();
const { insert, get } = require("../controller/controller");

router.post("/alarm", (request, response) => insert(request, response));

router.get("/get", (request, response) => get(request, response));

module.exports = {
  router,
};
