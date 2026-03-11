"use strict";

var server = require("server");
var pulsarHelpers = require("*/cartridge/scripts/helpers/pulsarHelpers");
server.extend(module.superModule);

server.append("Confirm", function (req, res, next) {
  // Check both query parameters (GET) and form data (POST)
  var orderId = req.form.orderID || req.querystring.orderID;
  var orderToken = req.form.orderToken || req.querystring.orderToken;

  res.setViewData(pulsarHelpers.getCustomer(req.currentCustomer));
  res.setViewData(pulsarHelpers.getCart());
  res.setViewData(pulsarHelpers.getOrder(orderId, orderToken));

  next();
});

module.exports = server.exports();
