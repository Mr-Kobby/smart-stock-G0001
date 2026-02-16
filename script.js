let cart = {};

function addToCart(name, price) {
    if (cart[name]) {
        cart[name].qty += 1;
    } else {
        cart[name] = { price: price, qty: 1 };
    }
    renderCart();
}

function renderCart() {
    let tbody = document.querySelector("#cartTable tbody");
    tbody.innerHTML = "";

    let grandTotal = 0;

    for (let item in cart) {
        let total = cart[item].price * cart[item].qty;
        grandTotal += total;

        let row = `
            <tr>
                <td>${item}</td>
                <td>${cart[item].qty}</td>
                <td>${cart[item].price}</td>
                <td>${total}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    }

    document.getElementById("grandTotal").innerText = grandTotal;
}

function proceedToPayment() {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Proceeding to payment page...");
        // window.location.href = "payment.html";
    }
}

        `;
    });
}