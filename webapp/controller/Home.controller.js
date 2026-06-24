sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "../formatter/Formatter",
    "sap/ui/core/Fragment"
], (Controller, JSONModel, Formatter, Fragment) => {
    "use strict";

    return Controller.extend("com.mandeep.zformatter.controller.Home", {
        formatter: Formatter,
        onInit() {
            var that = this;
            var oJSONModel = new JSONModel();
            oJSONModel.loadData("model/Users.json");
            that.getView().setModel(oJSONModel, "oJSONModel");
        },

        async onUserPress (oEvent) {
            // alert("Inside onUserPress");
            // console.log("oEvent: ", oEvent)
            var that = this;
            var oColumListItem = oEvent.getSource();
            var oBindingContext = oColumListItem.getBindingContext("oJSONModel");
            var oUser = oBindingContext.getObject();

            this.oDialog = await Fragment.load({
                id: that.getView().getId(),
                name: "com.mandeep.zformatter.fragments.UserDetails",
                controller: that
            })
            that.getView().addDependent(this.oDialog);
            var oUserModel = new JSONModel(oUser);
            this.oDialog.setModel(oUserModel, "oUserModel");
            this.oDialog.open()
        },

        onCloseDialogBox () {
            this.oDialog.close();
        }
        
    });
});