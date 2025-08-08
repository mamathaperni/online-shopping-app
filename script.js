

//elements references
const productscontainer=document.getElementById("productscontainer");
const cartcontainer=document.getElementById("cartcontainer");
const feedbackelement=document.getElementById("feedback");
const clearcartbutton=document.getElementById("clearcart");
const sortbutton=document.getElementById("sortbutton");

//default products
const products=[
    {
        "id": 1,
        "name": "Laptop",
        "price": 50000,
    },

    {
        "id": 2,
        "name": "Mobile",
        "price": 20000,
        
    },

    {
        "id": 3,
        "name": "Tablet",
        "price": 5000,
    },

    {
        "id": 4,
        "name": "Smartwatch",
        "price": 10000,
    },

     {
        "id": 5,
        "name": "Headphones",
        "price": 8000,
     },
];

//empty cart
const cart=[];







      // <div class="product-row">
    //     <span>Laptop  - Rs.50000</span>
    //     <button>Add to cart</button>

    //      </div>



//the given is one way to create buttons  and boxes
    /* const productrow =`   <div class="product-row">
         <p>${iteam.name}-Rs.${iteam.price}</p>
         <button>Add to cart</button>

         </div> `

         productscontainer.insertAdjacentHTML("beforeend",productrow);
 */


         //Another way to create is 
        //  where we can also create elements dynamically like(button,paragraph) using js
//         const {id,name,price}=iteam//here we did destructuring
//      const  divelement=  document.createElement("div");
//      divelement.className="product-row";
//      divelement.innerHTML=
//     ` <p>${name}-Rs.${price}</p>
//          <button onclick="addtocart(${id})">Add to cart</button>`;
//          productscontainer.appendChild(divelement);
// });
// }


function renderproductdetails(){
    products.forEach(function(iteam){

    

      const {id,name,price}=iteam//here we did destructuring
     const  divelement=  document.createElement("div");
     divelement.className="product-row";
     divelement.innerHTML=
    ` <p>${name}-Rs.${price}</p>
         <button onclick="addtocart(${id})">Add to cart</button>`;
         productscontainer.appendChild(divelement);
});
}

//Add to cart function
function addtocart(id){


    //check if the product aleardy available in the cart
    const isproductavilabel=cart.some((iteam) => iteam.id===id);//here we make in single line due to one statement to return
          if(isproductavilabel){
        alert("Product already in cart");//here if needed we can give alert message
        updateuserfeedback(`already added to the cart `,"failure");
        return;
    }
    



    console.log("item added to cart",id);
       const producttoadd= products.find(function(iteam){
        return iteam.id===id;

    });
    console.log(producttoadd);
    cart.push(producttoadd);
    console.log("Cart:", cart);
    renderCartDetails();
   



//  feedbackelement.textContent=`${name}is added to cart successfully!`;//feedback message
updateuserfeedback(`${producttoadd.name}is added to cart successfully!`,"sucess")//we use like these because in future we can reuse the code.
}

function renderCartDetails(){
     cartcontainer.innerHTML="";//we make cartcontainer empty so that it will not repeat the same items 
    cart.forEach(function(iteam){
    const{id,name,price}=iteam;//here we do destructuring
const cartiteamrow=` <div class="product-row">
        <p>${name}-Rs.${price} </p>
        <button  onclick="removefromcart(${id})">Remove</button>;

         </div> 
         `;
;
 cartcontainer.insertAdjacentHTML("beforeend",cartiteamrow);
   });
//    let totalprice=0;
   console.log("Cart:", cart);
//  for (let i=0;i<cart.length;i++){
//     totalprice=totalprice+cart[i].price;

// }

//now using reduce method
const totalprice=cart.reduce(function(prev,cur){
    return prev+cur.price;//here prev is previous value and cur is current value

    },0);
  document.getElementById("totalprice").textContent=`Rs.${totalprice}`;//we update the total price in the h2 tag

;
}

function removefromcart(id){
    console.log(id);
    const product =cart.find((iteam)=> iteam.id===id);//find the product to remove
   // const updatedcart= cart.filter(function(iteam){  
     //   return iteam.id!==id;


// });
const iteamindex=cart.findIndex((iteam) => iteam.id===id);//find the index of the product to remove
cart.splice(iteamindex,1);//remove the product from the cart using splice method
// console.log( updatedcart);

updateuserfeedback(`${product.name} removed from cart`,"failure");//update the user feedback
 renderCartDetails()
}

//used to reset the timer
  let timerid;

function updateuserfeedback(message,type){
    clearTimeout(timerid);
     feedbackelement.style.display='block';//we make feedback message visible
    //here type can be sucess or failure
    if(type==="sucess"){
        feedbackelement.style.backgroundColor="green";
    }
    if(type==="failure"){
        feedbackelement.style.backgroundColor="red";
    }
    feedbackelement.textContent=message;//feedback message
      
    
  timerid=setTimeout(function(){
        feedbackelement.style.display='none';//after 3 seconds the feedback message will hide

},3000); //after 3 seconds the feedback message will call

}


function clearcart(){//here inside function we add

     cart.length=0;//clear the cart
    renderCartDetails();//render the cart details
    updateuserfeedback("Cart cleared!", "sucess");//update the user feedback
}



function sortbyprice(){
     cart.sort(function(product1,product2){//here we take comparision function.
   return product1.price-product2.price;
    });
    renderCartDetails();

}
clearcartbutton.addEventListener("click", clearcart);


sortbutton.addEventListener("click",sortbyprice);
//rendering products
renderproductdetails();
/* function testingDetails(value){
    console.log("cliked in testing button",value);
}
 */

//destructuring - we can use it in both objects and Arrays
// destructuring helps acessing the values of an object or array without having to use the dot notation or index notation
// we acess the values like product.price,product.name  unlike writting like these we can do destructuring.
//by doing destructuring we can acess the values directly through keys in object or index in array



/*document.textContent("hello")//these is used to write simple text into document.
  document.innerHTML("")//these is used to write the html elements into document.*/
// example:
/* if we give <b></b> tage in the textcontent it will not change the text we written to bold 
but if we write <b></b> tag in the innerHTML it will change the text we written into bold*/