let title=document.getElementById('title') ;
let price=document.getElementById('price') ;
let taxes=document.getElementById('taxes') ;
let ads=document.getElementById('ads') ;
let discount =document.getElementById('discount') ;
let count=document.getElementById('Count') ;
let total=document.getElementById('total') ;
let category=document.getElementById('category') ;
let submit =document.querySelector('.submit') ;
let mood='create' ;
let tmp;
function getTotal()
{

     if(price.value != '')
     {
         let result =( +price.value /* يحول القيمة النصية إلى رقم  + */ + +taxes.value + +ads.value )- +discount.value ;
            total.innerHTML=result ;
            total.style.backgroundColor='green'  ;
    }
     else{
         total.innerHTML='' ;
         total.style.backgroundColor='red'  ;
        }  
}
//>>>>>>>>>>>>>>>>>>>>>>
let array ;

if(localStorage.product != null)
{
      array = JSON.parse(localStorage.product) ;
}
else{
    array=[] ;
}

//>>>>>>>>>>>>>>>>>>>>>>

submit.onclick=function()
{
    getTotal() ; 
    let object={

            title:title.value.toLowerCase() ,
            price:price.value ,
            taxes:taxes.value ,
            ads:ads.value ,
            discount:discount.value ,
            total:total.innerHTML ,
            count:count.value ,
            category:category.value.toLowerCase() ,
               }
    if(mood==='create')
    {
         if(object.count>1)
           {
               for(let i=0 ; i<object.count ; i++) 
                   {
                      array.push(object) ;
                   }
           }
           else{
                  array.push(object) ;
               }

    }else{
        array[tmp]=object ;
        mood='create' ;
        submit.innerHTML='Create' ;
        count.style.display='block' ;
    }
              
               localStorage.setItem("product" , JSON.stringify(array)) ;

               ClearData() ;
               ShowData() ;
}




function ClearData()
{
    title.value='' ;
    price.value='' ;
    taxes.value='' ;
    ads.value='' ;
    total.innerHTML='' ;
    category.value='' ;
    discount.value='' ;
    count.value='' ;
}

function ShowData()
{
    getTotal() ;
  let table ='' ;
  for(let i=0 ; i< array.length ; i++)
  {
    table+=`
       <tr>
       <td>${i}</td>
       <td>${array[i].title}</td>
       <td>${array[i].price}</td>
       <td>${array[i].taxes}</td>
       <td>${array[i].ads}</td>
       <td>${array[i].discount}</td>
       <td>${array[i].total}</td>
       <td>${array[i].category}</td>
       <td><button onclick="updateData(${i})">update</button></td>
       <td><button onclick="deleteData(${i})" >delete</button></td>
     
       </tr>
    ` ;
      
  }
 document.getElementById('tbody').innerHTML=table ;
 const deel=document.getElementById("deleteAll") ;
  if(array.length>0)
  {
        deel.innerHTML=`<button onclick="deleteAll()"> delete all(${array.length}) </button>` ;
  }
  else{
      deel.innerHTML="" ;
  }
}
 ShowData() ;
 //>>>>>>>>>>>>>>>>>>>>>>

 function deleteData(i)
 {
      array.splice(i , 1) ;
     localStorage.product=JSON.stringify(array) ;
      ShowData()
 }
 function deleteAll()
 {
     localStorage.clear() ;
     array.splice(0) ;
      ShowData() ;
 }
 function updateData(i)
 {
    title.value=array[i].title ;
    price.value=array[i].price ;
    taxes.value=array[i].taxes ;
    ads.value=array[i].ads ;
    discount.value=array[i].discount ;
    getTotal() ;
    count.style.display='none' ;
    category.value=array[i].category ;
    submit.innerHTML='Update' ;
    mood='Update' ;
    tmp=i ;
    
 }
 
