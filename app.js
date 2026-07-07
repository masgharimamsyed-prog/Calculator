let input=document.querySelector('input');
function append(inp){
    if( input.value=='Invalid Input'){
        clearAll();
    }
    input.value+=inp;
}

function clearAll(){
    input.value="";
}

function calculate(){
    try{
 let ans=eval(input.value);
     input.value=ans;
    }
    catch{
        input.value='Invalid Input';
    }
   
}

