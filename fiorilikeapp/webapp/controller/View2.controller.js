sap.ui.define(
    ["ey/fin/ap/controller/BaseController",
        "sap/m/MessageBox",
        "sap/m/MessageToast"
    ],
    function(BaseController, MessageBox, MessageToast){
            return BaseController.extend("ey.fin.ap.controller.View2",{

                onBack: function(){
                    // //Step 1 :- Get the view 2 object
                    // var oView = this.getView();
                    // //Step 2 :- Get the parent object
                    // var oAppCon = oView.getParent();
                    // //Navigate to View 1
                    // oAppCon.to("idView1");
                    this.getView().getParent().to("idView1");
                },
                onSave: function(){
                    MessageBox.confirm("Would you like to save ?", {
                        onClose: function(){
                            //this pointer is not accessibke to the controller object
                            //hence this line is dumping in the console
                            //i want to show a loading indicator
                            this.getView().setBusy(true);
                            //Option 2 - Create a local variable and store their the this ponter
                            //then use the this pointer to send the controller object
                            var that = this;
                            setTimeout(function(){
                                //removing my loading indicator
                                that.getView().setBusy(false);
                                MessageToast.show("Dost!, Your order was saved👍");
                            }, 5000);
                        }//We are explictly passing the controller object as a event handler
                        .bind(this)
                    })
                },
                onCancel: function(){
                    // MessageToast.show("Hello User, You just cancelled the Order");
                }

            });
    }
);