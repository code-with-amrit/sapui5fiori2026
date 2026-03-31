sap.ui.define(
    ["sap/ui/core/UIComponent"],
    function(UIComponent){
            return UIComponent.extend("ey.fin.ap.Component", {
                manifest: "json",
                init: function(){
                    //All our initialization code we will write here
                    //For now I will call my parent class consutructor here
                    UIComponent.prototype.init.apply(this); //Syntax to call parent Class constructor of UIComponent
                },
                createContent: function(){
                        // return new sap.m.Button({
                        //     text: "Its working or not?"
                        // });

                    //Root view of our app which is initialized by the Component.js
                    var oAppView = new sap.ui.view({
                        id: "idAppView",
                        viewName: "ey.fin.ap.view.App",
                        type: "XML"
                    });

                    //Create the View 1 Object
                    var oView1 = new sap.ui.view({
                        id: "idView1",
                        viewName: "ey.fin.ap.view.View1",
                        type: "XML"
                    });

                    //Create the View 2 Object
                    var oView2 = new sap.ui.view({
                        id: "idView2",
                        viewName: "ey.fin.ap.view.View2",
                        type: "XML"
                    })

                    //get the object of app container which is inside our App View
                    var oAppCon = oAppView.byId("idAppCon");

                    //Add a page inside the App Container
                    oAppCon.addPage(oView1);

                    //Addd my second page in the App Container
                    oAppCon.addPage(oView2);


                    return oAppView;

                },
                destroy: function(){

                }

            });
    }
);