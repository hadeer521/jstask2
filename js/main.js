
//var x = prompt ("what is the price of the product? ")
//if( x<20 ){
   // alert("cheap");
//}
//else if( x>20 ){
  //  alert("expensive");
//}
//else if( x==20 ){
  //  alert("cool")
//}

//else{
    
    //alert("Not a number")
//}
//=================================================================================================

function convertDollar(){
    var dollar=document.getElementById("dollar").value;
    var result=document.getElementById("result");

   if(dollar==""){
    result.innerHTML="Enter Data";
    return false;
   }
   else if(isNaN(dollar)){
    result.innerHTML="Enter number not text";
    return false ;
   }
   else if(dollar<0){
    result.innerHTML="Enter a postive number ";
    return false ;
   }
   else if (dollar==0){
    result .innerHTML="Enter a number rathar than zero"
    return false 
   }
   else{
    result.innerHTML= dollar *55 + "L.E";
    return false;
   }
   
}

//=========================================================================

//switch

var x =prompt("who is the winner ?")
switch (x){
    case "Germany":{
        alert("No not Germany")
        break;
    }
    case "Egypt":{
        alert("Wrong Answer ")
        break;
    }

    case "Barzil" :{
       alert ("Great, You are wright ") 
       break;
    }

    default:{
        alert("Not The Winner ,Try again ")
    }

}

//======================================================================