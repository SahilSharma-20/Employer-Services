sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/IconPool"
], function (Controller) {
    "use strict";

    return Controller.extend("emp.srv.employerservices.controller.Home", {
        onInit: function () {
            // Dynamically set image path
            var sImagePath = sap.ui.require.toUrl("emp/srv/employerservices/img/1528296-g.jpg");
            this.getView().byId("homeImage").setSrc(sImagePath);
        }
    });
});
