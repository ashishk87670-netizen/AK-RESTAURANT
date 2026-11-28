function orderFood() {
    let item = document.getElementById("foodItem").value;
    let quantity = document.getElementById("qty").value;
    let msg = document.getElementById("orderMsg");

    if (item === "") {
        msg.style.color = "red";
        msg.innerText = "Please select a food item first!";
    } else if (quantity <= 0) {
        msg.style.color = "red";
        msg.innerText = "Please enter a valid quantity!";
    } else {
        msg.style.color = "green";
        msg.innerText = "Order Confirmed: " + quantity + " x " + item + ". Thank you!";
    }
}


