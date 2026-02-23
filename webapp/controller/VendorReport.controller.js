sap.ui.define([
 "sap/ui/core/mvc/Controller",
 "sap/ui/model/json/JSONModel"
], function(Controller, JSONModel){

 return Controller.extend("project1.controller.VendorReport", {

 onInit: function(){

  var oComponent = this.getOwnerComponent();
  var oModel = oComponent.getModel();
  
  var products = oModel.getProperty("/Products");

  var vendorMap = {};

  products.forEach(function(p){

   var vendor = p.VendorName || "Unknown";

   var cost = p.Quantity * p.Price;

   var revenue = p.Quantity * p.SellingPrice;

   if(!vendorMap[vendor]){

    vendorMap[vendor] = {

     Vendor:vendor,
     Products:0,
     Cost:0,
     Revenue:0,
     Profit:0

    };

   }

   vendorMap[vendor].Products++;

   vendorMap[vendor].Cost += cost;

   vendorMap[vendor].Revenue += revenue;

   vendorMap[vendor].Profit =
    vendorMap[vendor].Revenue -
    vendorMap[vendor].Cost;

  });

  var vendorReport =
   Object.values(vendorMap);

  var oViewModel = new JSONModel({
    VendorReport: vendorReport,
    Products: products
  });

  this.getView().setModel(oViewModel);

 },

 onBack:function(){

  this.getOwnerComponent()
   .getRouter()
   .navTo("main");

 },

 onProductPress: function(oEvent){

  var sPath = oEvent.getSource()
   .getBindingContext()
   .getPath();

  var sIndex = sPath.split("/")[2];

  this.getOwnerComponent()
   .getRouter()
   .navTo("detail", {
    index: sIndex
   });

 }

 });

});

