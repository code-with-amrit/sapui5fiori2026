sap.ui.define(
    ["doremon/controller/BaseController",
     "doremon/model/models",
     "doremon/util/formatter",
     "sap/m/MessageBox",
     "sap/m/MessageToast",
     "sap/ui/table/Column"   
    ],
    function(Controller, models, Formatter, MessageBox, MessageToast, Column){
        return Controller.extend("doremon/controller/Main", {

            //Global variable
            oZkas : sap.ui.getCore(),
            oFormatter : Formatter,

            //write down all the functions of the controller here!
          // Construcor : a Functon which gets called by default
        // when the object of the controller is created by the Framework

            onInit: function(){
                console.log("Controller is now ready to be used!");

                //Step 1 :- Create a brand new model object
                var oModel = models.createJSONModel("model/mockdata/mydata.json");
                var oModel2 = models.createJSONModel("model/mockdata/dataset.json");
                var oModelXML = models.createXMLModel();
                var oResourceModel = models.createResourceModel();

                //making Resource Model
                this.oZkas.setModel(oResourceModel, 'i18n');

                //Step 3 :- make the model aware to the application
                // sap.ui.getCore().setModel(oModel); // default model 
                // this.oZkas.setModel(oModelXML); //using our XML Model
                this.oZkas.setModel(oModel); //taking json model as default model as it is more better
                


                //When we have multiple models to be set the app level
                //by default the last one will override the previous one
                this.oZkas.setModel(oModel2, "got"); // named model! 
                
                //syntax 3 for property binding
                // var oSalary = this.getView().byId("idSalary");
                // oSalary.bindValue("/empStr/salary");

                //syntax 4 for property binding
                // var oCurrency = this.getView().byId("idCurr");
                // oCurrency.bindProperty("value", "/empStr/currency");



            },
            onSelectRow: function(oEvent){
                    // alert("Aa Gya!!");
                    // debugger;
                    //Step 1 :- Get the path of the element from the memory
                    var sPath = oEvent.getParameter("rowContext").getPath();
                    //Step 2 :- Get the simple form object
                    var oForm = this.getView().byId("myForm");
                    //Step 3 :- We will do the binding with the Form and the Element
                    oForm.bindElement(sPath); //Aboslute Binding
            },
            onBeforeRendering: function(){
                // Suppose, I want to make the smoker field grade out if the emp name is Ananya
                if(this.oZkas.getModel().getProperty("/empStr/empName") === 'Ananya'){
                    this.getView().byId("idSmk").setEnabled(false); //gade out the smoker field
                }
            },
            // onAfterRendering: function(){
            //         //Show a blinking effect in the Simple form
            //         $('#idXML--myForm').fadeOut(3000, function(){
            //             $(this).fadeIn(3000);
            //         })
            // },
            testMyCode: function(){
                    //1. Get the object of the application
                    var oCore = this.oZkas;
                    //2. get the object of input field
                    var oInput = oCore.byId("idInput");
                    //3. get the value of the field.
                    var sValue = oInput.getValue(); //getting the value
                    //4. show it as a popup message
                    alert("SAP Ui5 says:" + sValue);                
            },
            // convertToLarge: function(inp){
            //     if(inp){
            //         return inp.toUpperCase();
            //     }
            // },
            onSelect: function(){
                this.getView().byId("idEmpId").setEnabled(false); //read mode
                this.getView().byId("idEmpName").setEnabled(false); //read mode
                this.getView().byId("idSalary").setEnabled(false); //read mode
                this.getView().byId("idCurr").setEnabled(false); //read mode                                                
            },
            onApprove: function(){
                // alert("Wah Enjoy!");
                MessageBox.confirm("Would you like to Confirm?", {
                    onClose: function(status){
                        // console.log(status);
                        if(status==='OK'){
                            MessageToast.show("Wallah!, The Employee is now onboarded!");
                        }
                    }
                });
            },
            onReject: function(){
                MessageBox.error("Oops, You have rejected the Employee!!");
            },
            onAddNewColumn: function(){
                //creating a new column on the fly
                var oCol = new Column({
                    label: 'New Col',
                    template: new sap.m.Text({
                        text: 'OMG 😁'
                    })
                });
                // debugger;
                //get the table object
                var oTable = this.getView().byId("idEmpTable");
                //Add the column dynamically
                oTable.addColumn(oCol);
            },
            onChangeState: function(){
                //1. get the model object
                var oModel = this.oZkas.getModel();
                //2. get the current value of the read_only property
                var bChange = oModel.getProperty("/empStr/read_only");
                //3. check the property and set the opposite values.
                if(bChange == false){
                    bChange = true;
                }
                else{
                    bChange = false;
                }

                //4 set this new value to the model properly
                oModel.setProperty("/empStr/read_only", bChange);

            },
            onShow: function(){
                // console.log(this.getView().byId("idEmpId").getValue("1001"));
                // console.log(this.getView().byId("idEmpName").getValue("Rahul Sharma"));
                // console.log(this.getView().byId("idSalary").getValue("4500")); 
                // console.log(this.getView().byId("idCurr").getValue("EUR")); 


                // var oModel = sap.ui.getCore().getModel();
                // //call the model function to get the data from the model
                // var sData = oModel.getProperty("/empStr");
                // console.log(sData);
                
                //change the model
                //get the model object
                var oModel = sap.ui.getCore().getModel();

                //change the properties
                oModel.setProperty("/empStr", {
                    "empId": "959595",
                    "empName": "Sparta",
                    "salary": "12500",
                    "currency": "INR",
                    "read_only": true
                });
                
                

            },
            onPrint: function(){
                console.log(sap.ui.getCore().getModel().getProperty("/empStr"));
            },
            onFlipFlop: function(){
                //get the both model objects
                let oModel = sap.ui.getCore().getModel(); //default model
                let oModelGot = sap.ui.getCore().getModel("got"); //named model
                


                //simply interchange these models
                //make the default as named and named as default.
                sap.ui.getCore().setModel(oModelGot); //turning the named into default
                sap.ui.getCore().setModel(oModel, "got"); //turning the default into named


            },
            onClick: function(){
                    // get the view object
                    var oView = this.getView(); // return me the XML View object
                    // get the input control object
                    // var oInp = oView.byId("idZkas"); //sap.ui.getCore().byId("idXML--idZkas");
                    // show the data.
                    // oInp.getValue();
                    // oInp.setValue("Wah, Maja Aa gya!!!");
                    // oInp.setEnabled(false); //turning the editing off

                    //fill the default values to our form
                    oView.byId("idEmpId").setValue("10001");
                    oView.byId("idEmpName").setValue("Rahul Sharma");
                    oView.byId("idSalary").setValue("1500");
                    oView.byId("idCurr").setValue("USD");                                
                }

        });
    }

);