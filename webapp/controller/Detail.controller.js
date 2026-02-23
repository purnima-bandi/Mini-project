sap.ui.define([
 "sap/ui/core/mvc/Controller"
], function (Controller) {

"use strict";

return Controller.extend("project1.controller.Detail", {

 onInit: function () {

  var oComponent = this.getOwnerComponent();
  var oRouter = oComponent.getRouter();
  var oModel = oComponent.getModel();

  // Set model on the view
  this.getView().setModel(oModel);

  oRouter.getRoute("detail")
   .attachPatternMatched(this._onObjectMatched, this);

 },

 _onObjectMatched: function (oEvent) {

  var sIndex = oEvent.getParameter("arguments").index;
  var oView = this.getView();
  var oModel = oView.getModel();

  if (!oModel) {
   console.error("Model not found");
   return;
  }

  var aProducts = oModel.getProperty("/Products") || [];
  
  if (aProducts.length > sIndex) {
   var sPath = "/Products/" + sIndex;
   oView.bindElement(sPath);
  } else {
   console.error("Product index not found: " + sIndex);
  }

 },

 onBack: function () {

  this.getOwnerComponent()
   .getRouter()
   .navTo("main");

 },

 calculateProfit: function (sPrice) {

  var oView = this.getView();
  var oModel = oView.getModel();
  
  if (!oModel) return 0;
  
  var oContext = oView.getBindingContext();
  if (!oContext) return 0;
  
  var oProduct = oContext.getObject();
  if (!oProduct) return 0;
  
  var profit = oProduct.SellingPrice - oProduct.Price;
  return profit > 0 ? profit : 0;

 }

});

});