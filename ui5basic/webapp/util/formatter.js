sap.ui.define(
    ["sap/ui/core/format/NumberFormat"],
    function(NumberFormat){
        return{
            convertToLarge: function(inp){
                if(inp){
                    return inp.toUpperCase();
                }
            },
            formatMyAmount: function(amount, currency){
                // get the currency instance
                var oCurrencyFormat = NumberFormat.getCurrencyInstance(
                    {
                        "currencyCode": false
                    }
                );
                //this formatter takes two arguments { amount, currency }
                return oCurrencyFormat.format(amount, currency);
            }            
        }
    }
);