// =====================
// Moon Coffee Admin System
// =====================

if(localStorage.getItem("adminLogin") !== "true"){
    window.location.href = "admin-login.html";
}

let oldOrdersCount = null;

// =====================
// Message
// =====================

function showMessage(text){

    let box = document.createElement("div");

    box.className = "message";

    box.innerHTML = text;

    document.body.appendChild(box);

    setTimeout(()=>{
        box.remove();
    },3000);

}

// =====================
// Load Orders
// =====================

async function loadOrders(){

    try{

        const response = await fetch("http://localhost:3000/api/orders");

        const orders = await response.json();

        // اولین بار فقط تعداد را ذخیره کن
        if(oldOrdersCount === null){

            oldOrdersCount = orders.length;

        }

        // سفارش جدید
        else if(orders.length > oldOrdersCount){

            showMessage("🔔 سفارش جدید دریافت شد");

            const sound = document.getElementById("orderSound");

            if(sound){

                sound.play().catch(err=>console.log(err));

            }

            oldOrdersCount = orders.length;

        }

        // اگر تعداد کمتر شد یا مساوی بود
        else{

            oldOrdersCount = orders.length;

        }

        const box = document.getElementById("orders");

        box.innerHTML = "";

        if(orders.length === 0){

            box.innerHTML = `
            <p style="text-align:center;color:#aaa">
            هنوز سفارشی ثبت نشده ☕
            </p>
            `;

            return;

        }

        orders.forEach(order=>{

            let products = "";

            let total = 0;

            order.products.forEach(item=>{

                const qty = item.qty || 1;

                const price = item.price * qty;

                total += price;

                products += `
                <li>
                    ☕ ${item.name} × <b>${qty}</b>
                    <br>
                    ${price.toLocaleString()} تومان
                </li>
                `;

            });

            box.innerHTML += `
            <div class="order">

                <h3>👤 ${order.customer}</h3>

                <p>🪑 میز: ${order.table}</p>

                <p>🕒 زمان: ${order.time}</p>

                <p>
                🟡 وضعیت:
                <b>${order.status}</b>
                </p>

                <h4>🛒 سفارش‌ها:</h4>

                <ul>
                    ${products}
                </ul>

                <h3>
                💰 مبلغ کل:
                ${total.toLocaleString()} تومان
                </h3>

                <button onclick="completeOrder(${order.id})">
                    آماده شد ✅
                </button>

            </div>
            `;

        });

    }

    catch(error){

        console.log(error);

    }

}

// =====================
// Complete Order
// =====================

async function completeOrder(id){

    await fetch(`http://localhost:3000/api/orders/${id}`,{
        method:"PUT"
    });

    loadOrders();

}

// =====================
// Auto Refresh
// =====================

loadOrders();

setInterval(loadOrders,2000);

// =====================
// Logout
// =====================

function logout(){

    localStorage.removeItem("adminLogin");

    window.location.href = "admin-login.html";

}