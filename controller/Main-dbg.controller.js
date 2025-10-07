sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("emp.srv.employerservices.controller.Main", {

        onInit: function () {
            this.oRouter = this.getOwnerComponent().getRouter();

            // Show Home page by default
            this.oRouter.navTo("home");
        },

        onItemSelect: function (oEvent) {
            var sKey = oEvent.getParameter("item").getKey();
            if (sKey) {
                this.oRouter.navTo(sKey);
            }
        },

        onSideMenuToggle: function () {
            var oToolPage = this.byId("toolPage");
            oToolPage.setSideExpanded(!oToolPage.getSideExpanded());
        }

    });
});
