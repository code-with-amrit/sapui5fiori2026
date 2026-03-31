module.exports = {
    addNumbers : (a,b) => {
        return a + b;
    },

//calculate the size of an array
    calcSize : (arr) => {
         return arr.length;
    },

// print an array
    printArray : (arr) => {
        for ( let i = 0; i < arr.length; i++){
        const element = arr[i];
        console.log(element);
        }
    },

// printing jsonobject
    printJSON : (oJSON) => {
        for ( const key in oJSON){
            if (oJSON.hasOwnProperty(key)){
            const element = oJSON[key];
                console.log(element);
            }    
        }
    }
}