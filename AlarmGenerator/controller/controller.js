const { insertData, upsertData, getData } = require("../connector/connector");

async function insert(request, response) {
  const result = await insertData(request);
  const status = result.acknowledged ? 201 : 500;
  response.sendStatus(status);
}

async function get(request, response) {
  const result = await getData();
  response.send(result);
}

module.exports = {
  insert,
  get,
};
