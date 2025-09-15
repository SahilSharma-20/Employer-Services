sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("emp.srv.employerservices.controller.MedCard", {
        onInit: function () {},

        onRequestCard: function () {
            MessageToast.show("Request for new medical card created (mock).");
        }
    });
});
