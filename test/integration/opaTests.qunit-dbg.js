/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["emp/srv/employerservices/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
