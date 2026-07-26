// =====================
// Moon Coffee System
// =====================


let cart = [];

let cartCount = document.getElementById("cart-count");




// =====================
// Cart Count
// =====================


function updateCart(){


    let count = 0;


    cart.forEach(item=>{

        count += item.qty;

    });



    if(cartCount){

        cartCount.innerText = count;

    }

}






// =====================
// Message
// =====================


function showMessage(text){


    let box = document.createElement("div");


    box.className="message";


    box.innerHTML=text;


    document.body.appendChild(box);



    setTimeout(()=>{

        box.remove();

    },2500);


}







// =====================
// Add To Cart
// =====================


function addToCart(name,price){



    let product = cart.find(item=>item.name===name);



    if(product){


        product.qty++;


    }

    else{


        cart.push({

            name:name,

            price:price,

            qty:1

        });


    }



    updateCart();


    showMessage("✅ به سبد خرید اضافه شد");

}








// =====================
// Cart Window
// =====================



function openCart(){


    let box=document.getElementById("cart-box");


    if(box){

        box.style.display="block";

        showCart();

    }


}




function closeCart(){


    let box=document.getElementById("cart-box");


    if(box){

        box.style.display="none";

    }


}









// =====================
// Show Cart
// =====================



function showCart(){



    let items=document.getElementById("cart-items");

    let total=document.getElementById("total-price");



    if(!items || !total) return;




    items.innerHTML="";


    let sum=0;




    cart.forEach((item,index)=>{



        let price=item.price * item.qty;


        sum += price;




        items.innerHTML += `



        <div class="cart-item">


            <h3>
            ☕ ${item.name}
            </h3>



            <p>

            ${price.toLocaleString()}
            تومان

            </p>



            <button onclick="changeQty(${index},-1)">
            ➖
            </button>



            <span>
            ${item.qty}
            </span>



            <button onclick="changeQty(${index},1)">
            ➕
            </button>



            <button onclick="removeItem(${index})">

            ❌ حذف

            </button>



        </div>



        `;



    });




    total.innerText=sum.toLocaleString();


}








// =====================
// Change Quantity
// =====================



function changeQty(index,value){



    cart[index].qty += value;



    if(cart[index].qty <=0){


        cart.splice(index,1);


    }




    updateCart();


    showCart();


}








// =====================
// Remove Item
// =====================



function removeItem(index){


    cart.splice(index,1);


    updateCart();


    showCart();


}








// =====================
// Send Order
// =====================



async function sendOrder(){



    let name=document
    .getElementById("customerName")
    .value.trim();



    let table=document
    .getElementById("tableNumber")
    .value.trim();



    let note=document
    .getElementById("note")
    .value.trim();






    if(name===""){


        showMessage("❌ لطفا نام را وارد کنید");

        return;

    }





    if(table===""){


        showMessage("❌ لطفا شماره میز را وارد کنید");

        return;

    }





    if(cart.length===0){


        showMessage("❌ سبد خرید خالی است");

        return;

    }






    let order={


        customer:name,


        table:table,


        note:note,


        products:cart


    };






    try{


        let response=await fetch(

        "http://localhost:3000/api/orders",

        {


            method:"POST",


            headers:{


                "Content-Type":"application/json"

            },


            body:JSON.stringify(order)


        });



        let data=await response.json();



        console.log(data);



        showMessage(
        "✅ سفارش شما با موفقیت ارسال شد"
        );





        cart=[];


        updateCart();


        showCart();





        document.getElementById("customerName").value="";

        document.getElementById("tableNumber").value="";

        document.getElementById("note").value="";



    }


    catch(error){



        console.log(error);


        showMessage(
        "❌ ارتباط با سرور برقرار نشد"
        );


    }



}







updateCart();