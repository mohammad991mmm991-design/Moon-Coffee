// ==========================
// Moon Coffee Menu System
// ==========================


// عکس دسته بندی ها

const images = {

    "قهوه": "images/coffee.jpg",

    "شیک": "images/shake.jpg",

    "بستنی": "images/icecream.jpg",

    "نوشیدنی": "images/drink.jpg",

    "دسر": "images/dessert.jpg",

    "وافل": "images/waffle.jpg",

    "ذرت": "images/corn.jpg"

};




// لیست محصولات

const menu = [


{name:"اسپرسو", category:"قهوه", price:120000},

{name:"کاپوچینو", category:"قهوه", price:150000},

{name:"لاته", category:"قهوه", price:170000},

{name:"موکا", category:"قهوه", price:190000},



{name:"شیک نوتلا", category:"شیک", price:220000},

{name:"شیک شکلات", category:"شیک", price:200000},

{name:"شیک موز", category:"شیک", price:190000},

{name:"شیک توت فرنگی", category:"شیک", price:210000},




{name:"وافل ساده", category:"وافل", price:180000},

{name:"وافل میوه‌ای", category:"وافل", price:230000},

{name:"وافل مغزدار", category:"وافل", price:250000},

{name:"وافل ویژه", category:"وافل", price:300000},




{name:"بستنی قیفی", category:"بستنی", price:100000},

{name:"بستنی سنتی مغزدار", category:"بستنی", price:180000},

{name:"فالوده بستنی", category:"بستنی", price:200000},

{name:"کیک بستنی", category:"بستنی", price:250000},




{name:"آب انار", category:"نوشیدنی", price:150000},

{name:"آب پرتقال", category:"نوشیدنی", price:140000},

{name:"آب هویج", category:"نوشیدنی", price:150000},

{name:"موهیتو", category:"نوشیدنی", price:180000},




{name:"ذرت", category:"ذرت", price:120000},

{name:"ذرت لیوان بزرگ", category:"ذرت", price:180000}


];





const menuList = document.getElementById("menu-list");




// ساخت کارت

function createCard(item){



const card = document.createElement("div");


card.className="card";



card.innerHTML = `


<img 
src="${images[item.category]}"
class="product-image"
alt="${item.name}">



<h3>
${item.name}
</h3>



<p>
${item.category}
</p>



<span>
${item.price.toLocaleString()} تومان
</span>



<button class="add-btn">

افزودن سفارش

</button>



`;




card.querySelector(".add-btn").onclick = ()=>{


    addToCart(
        item.name,
        item.price
    );


};



return card;



}







// نمایش همه محصولات

function showMenu(list){



menuList.innerHTML="";



list.forEach(item=>{


    menuList.appendChild(
        createCard(item)
    );


});


}




showMenu(menu);







// ==========================
// فیلتر دسته بندی
// ==========================



function filterMenu(category){



let result = menu.filter(item=>{


return category==="همه" || item.category===category;


});



showMenu(result);



}
