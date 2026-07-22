let orders = JSON.parse(localStorage.getItem("orders")) || [];

let output = "";

if(orders.length === 0){

    output = "<h3>No Orders Yet</h3>";

}else{

    orders.forEach(function(order){

        output += `
        <div class="review">
            <h3>📅 ${order.date}</h3>
        `;

        order.items.forEach(function(item){

            output += `
            <p>
            ${item.name} × ${item.quantity}
            - ₹${item.price * item.quantity}
            </p>
            `;

        });

        output += "</div>";

    });

}

document.getElementById("ordersList").innerHTML = output;