sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "../formatter/Formatter"
], (Controller, JSONModel, Formatter) => {
    "use strict";

    return Controller.extend("com.mandeep.zformatter.controller.Home", {
        formatter: Formatter,
        onInit() {
            var that = this;
            var oJSONModel = new JSONModel();
            oJSONModel.loadData("model/Users.json");
            that.getView().setModel(oJSONModel, "oJSONModel");
        }
    });
});