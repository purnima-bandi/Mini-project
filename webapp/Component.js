sap.ui.define([
 "sap/ui/core/UIComponent"
], function(UIComponent){

"use strict";

return UIComponent.extend("project1.Component", {

 metadata: {
  manifest: "json"
 },

 init: function () {

    UIComponent.prototype.init.apply(this, arguments);

    var oData = {
        Products: [
            { ProductID: "L001", ProductName: "Dell Inspiron 15", Quantity: 10, Price: 55000, VendorName: "Dell", VendorID: "V001", PurchaseDate: "2026-02-10", Location: "Warehouse A", SellingPrice: 65000 },
            { ProductID: "L002", ProductName: "HP Pavilion 14", Quantity: 8, Price: 60000, VendorName: "HP", VendorID: "V002", PurchaseDate: "2026-02-12", Location: "Warehouse B", SellingPrice: 72000 },
            { ProductID: "L003", ProductName: "Lenovo ThinkPad E14", Quantity: 5, Price: 58000, VendorName: "Lenovo", VendorID: "V003", PurchaseDate: "2026-02-14", Location: "Warehouse A", SellingPrice: 69000 },
            { ProductID: "L004", ProductName: "Apple MacBook Air M1", Quantity: 3, Price: 85000, VendorName: "Apple", VendorID: "V004", PurchaseDate: "2026-02-15", Location: "Warehouse C", SellingPrice: 99000 },
            { ProductID: "L005", ProductName: "Acer Aspire 7", Quantity: 7, Price: 52000, VendorName: "Acer", VendorID: "V005", PurchaseDate: "2026-02-16", Location: "Warehouse B", SellingPrice: 62000 }
        ]
    };

    var oModel = new sap.ui.model.json.JSONModel(oData);
    this.setModel(oModel);

    var oRouter = this.getRouter();
    oRouter.attachBypassed(function(){
        console.log("Route not found");
    });
    oRouter.initialize();
}

});

});
