sap.ui.define([
    "sap/ui/core/UIComponent",
    "emp/srv/employerservices/model/models"
], function (UIComponent, models) {
    "use strict";

    return UIComponent.extend("emp.srv.employerservices.Component", {
        metadata: {
            manifest: "json",
            interfaces: ["sap.ui.core.IAsyncContentCreation"]
        },

        init: function () {
            // call base
            UIComponent.prototype.init.apply(this, arguments);

            // device model
            this.setModel(models.createDeviceModel(), "device");

            // mock data model (prototype data available to all views)
            this.setModel(models.createMockModel(), "mock");

            // enable routing
            this.getRouter().initialize();
        }
    });
});
