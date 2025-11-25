let title = document.getElementById("title");
let price = document.getElementById("price");
let ads = document.getElementById("ads");
let taxs = document.getElementById("taxs");
let discount = document.getElementById("discount");
let span = document.getElementById("span");
let table = document.getElementById("table");
let catagory = document.getElementById("catagory");
let RemoveAll = document.getElementById("RemoveAll");
let countInput = document.getElementById("count");

let totalValue = 0;

let saved = localStorage.getItem("products");
if (saved) {
    table.innerHTML = saved;
    if (table.innerHTML.trim() !== "") {
        RemoveAll.style.display = "block";
    }
}

function total() {
    let addPrice = Number(price.value);
    let addAds = Number(ads.value);
    let addTaxs = Number(taxs.value);
    let Discount = Number(discount.value);
    totalValue = addPrice + addAds + addTaxs - Discount;
    span.innerHTML = `Total : ${totalValue}`;
}
total();

document.getElementById("add").addEventListener("click", function () {

    if (title.value === "" || catagory.value === "" || price.value === "" || ads.value === "" || taxs.value === "" || discount.value === "") {
        alert("اكمل البيانات");
        return;
    }

    table.innerHTML += `
        <tr>
            <td>1</td>
            <td>${title.value}</td>
            <td>${price.value}</td>
            <td>${ads.value}</td>
            <td>${taxs.value}</td>
            <td>${discount.value}</td>
            <td>${catagory.value}</td>
            <td>${totalValue}</td>
            <td><button onclick="delet(this)" id="Delete">Delete</button></td>
            <td><button onclick="updateRow(this)">Update</button></td>
        </tr>
    `;

    localStorage.setItem("products", table.innerHTML);
    RemoveAll.style.display = "block";
    count();
    clearInputs();
});

RemoveAll.addEventListener("click", function () {
    localStorage.clear();
    table.innerHTML = `
        <tr class="head">
        <th>Id</th>
        <th>Title</th>
        <th>Price</th>
        <th>Ads</th>
        <th>Taxes</th>
        <th>Discount</th>
        <th>Catagory</th>
        <th>Total</th>
        <th>Delete</th>
        <th>Update</th>
        </tr>
    `;
    RemoveAll.style.display = "none";
});

function delet(btn) {
    let row = btn.parentElement.parentElement;
    row.remove();
    if (table.rows.length <= 1) {
        RemoveAll.style.display = "none";
    }
    localStorage.setItem("products", table.innerHTML);
}

function count() {
    let count = Number(countInput.value);
    for (let i = 0; i < count; i++) {
        table.innerHTML += `
            <tr>
                <td>${i + 2}</td>
                <td>${title.value}</td>
                <td>${price.value}</td>
                <td>${ads.value}</td>
                <td>${taxs.value}</td>
                <td>${discount.value}</td>
                <td>${catagory.value}</td>
                <td>${totalValue}</td>
                <td><button onclick="delet(this)" id="Delete">Delete</button></td>
                <td><button onclick="updateRow(this)">Update</button></td>
            </tr>
        `;
    }
    countInput.value = "";
    RemoveAll.style.display = "block";
    localStorage.setItem("products", table.innerHTML);
}

function updateRow(btn) {
    let row = btn.parentElement.parentElement;
    title.value = row.children[1].innerText;
    price.value = row.children[2].innerText;
    ads.value = row.children[3].innerText;
    taxs.value = row.children[4].innerText;
    discount.value = row.children[5].innerText;
    catagory.value = row.children[6].innerText;
    total();
    row.remove();
    localStorage.setItem("products", table.innerHTML);
}

function clearInputs() {
    price.value = "";
    title.value = "";
    ads.value = "";
    discount.value = "";
    catagory.value = "";
    taxs.value = "";
    span.innerHTML = "Total : 0";
}
