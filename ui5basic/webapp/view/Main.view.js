sap.ui.jsview("doremon.view.Main", {
    
        //standard functtions we must implement as a developer to build the view

        getControllerName: function(){
            // return "doremon.controller.Main";
        },
        createContent: function(oController){
            var oInput = new sap.m.Input("idInput"); // input control
            //by mistake we can write the processing logic here as well.
            var oAmrit = new sap.m.Button("idBtn", {
                text:"Click Me",
                // press: oController.testMyCode // calling our test function of the controller
            });

            //returning the objects of our UI controls  to Ui5 Framework
            return [oInput, oAmrit];


        }

});