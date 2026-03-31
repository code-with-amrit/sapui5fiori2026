sap.ui.define(
    ["ey/fin/ap/controller/BaseController"],
    function(BaseController){
        return BaseController.extend("ey.fin.ap.controller.View1", {

            onNext: function(){
                //Get me the view object
                var oView = this.getView();
                //View was added in the App container in component.js
                //I want the object of my container
                var oAppCon = oView.getParent(); //object of App Container


                //Write the logic to get the search item and then mapp it to the next View
                //Get the data from the Search Field
                var sData = this.getView().byId("idSearch").getValue();
                //for our View 1 App Component Controller is the parent from the parent I will ask about my page
                var oView2 = oAppCon.getPage("idView2");//This is our object of View 2
                //now we will set the title of our Page in View 2 dynamically
                var oPage2 = oView2.getContent()[0]; //Return our page from View 2
                //set the title
                oPage2.setTitle(sData);

                oAppCon.to("idView2");
            }

        });
    }
);