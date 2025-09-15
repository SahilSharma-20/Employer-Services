sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], function (JSONModel, Device) {
    "use strict";

    return {
        createDeviceModel: function () {
            var oModel = new JSONModel(Device);
            oModel.setDefaultBindingMode("OneWay");
            return oModel;
        },

        createMockModel: function () {
            var oData = {
                home: {
                    welcomeTitle: "Welcome to Employer Services / MSS",
                    welcomeText: "Use the left menu to open a service. This is a prototype mockup."
                },
                attendance: {
                    monthlyChangeReturns: [
                        { id: "MCR-001", employee: "A. Kumar", month: "Aug 2025", status: "Pending", submittedOn: "2025-09-01" },
                        { id: "MCR-002", employee: "S. Singh", month: "Aug 2025", status: "Approved", submittedOn: "2025-08-30" },
                        { id: "MCR-003", employee: "M. Rao", month: "Aug 2025", status: "Approved", submittedOn: "2025-08-12" },
                        { id: "MCR-004", employee: "Venkat. Raju", month: "Aug 2025", status: "Pending", submittedOn: "2025-08-03" }
                    ],
                    supplementaryChangeReturns: [
                        { id: "SCR-001", employee: "R. Sharma", type: "Address Update", status: "Pending", requestedOn: "2025-09-05" },
                        { id: "SCR-002", employee: "A. Khanna", type: "Address Update", status: "Pending", requestedOn: "2025-09-05" }
                    ]
                },
                lpc: {
                    requests: [
                        { id: "LPC-001", employee: "A. Kumar", type: "Last Pay Certificate", status: "Issued", issuedOn: "2025-08-25" },
                        { id: "LPC-002", employee: "S. Rao", type: "CTC", status: "Draft", requestedOn: "2025-09-02" },
                        { id: "LPC-003", employee: "P. Verma", type: "Handing Over Note", status: "Pending", requestedOn: "2025-09-07" }
                    ]
                },
                agi: {
                    certificates: [
                        { id: "AGI-001", employee: "A. Kumar", certType: "AGI", status: "Prepared", date: "2025-09-10" },
                        { id: "SGP-001", employee: "S. Singh", certType: "SGP", status: "Issued", date: "2025-08-20" },
                        { id: "SPP-1A-001", employee: "R. Sharma", certType: "SPP-1A", status: "Draft", date: "" }
                    ]
                },
                medCard: {
                    cards: [
                        { id: "MC-001", employee: "A. Kumar", cardNo: "MC12345", status: "Active", issuedOn: "2024-01-01" },
                        { id: "MC-002", employee: "S. Rao", cardNo: "MC12346", status: "Expired", issuedOn: "2020-05-10" },
                        { id: "MC-003", employee: "AR. Rao", cardNo: "MC12347", status: "Active", issuedOn: "2024-06-10" },
                        { id: "MC-004", employee: "M. Mendiratta", cardNo: "MC12348", status: "Active", issuedOn: "2020-06-11" }
                    ]
                },
                aar: {
                    reports: [
                        { id: "AAR-001", employee: "A. Kumar", year: "2024", type: "AAR", status: "Completed" },
                        { id: "CR-001", employee: "S. Singh", year: "2024", type: "Confidential Report", status: "Completed" }
                    ]
                },
                compassionate: {
                    proposals: [
                        { id: "CP-001", candidate: "R. Khanna", relation: "Spouse", status: "Recommended", appliedOn: "2025-07-10" },
                        { id: "CP-002", candidate: "V. Deshmukh", relation: "Father", status: "Recommended", appliedOn: "2025-07-10" }
                    ]
                }
            };

            var oModel = new JSONModel(oData);
            oModel.setDefaultBindingMode("TwoWay");
            return oModel;
        }
    };
});
