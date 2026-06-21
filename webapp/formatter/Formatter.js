sap.ui.define(
    [],
    function () {
        "use strict";

        return { 

            formatStatus: function (sStatus) {
                // if (sStatus === "A"){
                //     return "Active";
                // }
                // return "Inactive";

                return sStatus === "A" ? "🟢 Active" : "🔴 Inactive";
            },

            formatStatusState: function (sStatus) {
                return sStatus === 'A' ? "Success" : "Error"
            }
        }
    }
);