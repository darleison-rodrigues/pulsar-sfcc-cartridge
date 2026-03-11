"use strict";

var Site = require('dw/system/Site');
var Logger = require('dw/system/Logger');
var Template = require('dw/util/Template');
var HashMap = require('dw/util/HashMap');
var BasketMgr = require('dw/order/BasketMgr');

function getPulsarContext() {
    try {
        var model = new HashMap();
        var basket = BasketMgr.getCurrentOrNewBasket();
        var dwsidCookie = request.httpCookies['dwsid'];
        
        var context = {
            cart_value: basket.totalGrossPrice.available ? basket.totalGrossPrice.value : 0,
            cart_item_count: basket.productLineItems.length,
            checkout_step: null, // Logic to be refined based on controller context
            dwsid: dwsidCookie ? dwsidCookie.value.substring(0, 10) : ''
        };

        model.pulsarContext = JSON.stringify(context);
        return new Template('pulsar/include/pulsarInclude').render(model).text;
    } catch (e) {
        Logger.error('Error while rendering Pulsar context: {0}', e.message);
        return '';
    }
}

function htmlHead() {
    var preferences = Site.current.preferences.custom;
    if ("pulsarEnabled" in preferences && preferences.pulsarEnabled) {
        return getPulsarContext();
    }
    return '';
}

exports.htmlHead = htmlHead;
