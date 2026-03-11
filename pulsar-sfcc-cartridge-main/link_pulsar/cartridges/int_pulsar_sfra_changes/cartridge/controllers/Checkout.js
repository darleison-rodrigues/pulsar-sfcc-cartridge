"use strict";

var server = require("server");
var pulsarHelpers = require("*/cartridge/scripts/helpers/pulsarHelpers");
server.extend(module.superModule);

server.append("Begin", function (req, res, next) {
  res.setViewData(pulsarHelpers.getCustomer(req.currentCustomer));
  res.setViewData(pulsarHelpers.getCart());

  next();
});

module.exports = server.exports();
