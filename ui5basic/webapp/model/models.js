sap.ui.define(
    ["sap/ui/model/json/JSONModel",
     "sap/ui/model/resource/ResourceModel",
    "sap/ui/model/xml/XMLModel"   
    ],
    function(JSONModel, ResourceModel, XMLModel){
        return{
            // write down all the functions of the model
            createJSONModel: function(filePath){
                //Step 1 :- Create a brand new model object
                var oModel = new JSONModel();//sap.ui.model.json.JSONModel();

                // //Change the default binding Mode
                // oModel.setDefaultBindingMode("OneWay"); //forcing for one way binding

                //Step 2 :- load the model data
                oModel.loadData(filePath);


                return oModel;
            },
            createResourceModel: function(){
                var oResource = new ResourceModel({
                    bundleUrl: 'i18n/i18n.properties'
                });

                return oResource;

            },
            createXMLModel: function(){
                var oModel = new XMLModel();
                oModel.loadData("model/mockdata/myXmlData.xml");

                return oModel;

            }    
        }
    }
);