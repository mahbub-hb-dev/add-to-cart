let foodData = [
    {
      "id": 1,
      "category": 1,
      "name": "Classic Beef Burger",
      "price": 250.0,
      "currency": "BDT",
      "rating": 4.8,
      "delivery_time": "25 - 30 mins",
      "image_url": "Burger01.jpeg",
      "is_favorite": true,
      "available": true
    },
    {
      "id": 2,
      "category": 1,
      "name": "Chicken Burger",
      "price": 220.0,
      "currency": "BDT",
      "rating": 4.6,
      "delivery_time": "20 - 25 mins",
      "image_url": "Burger02.jpg",
      "is_favorite": false,
      "available": true
    },
    {
      "id": 3,
      "category": 1,
      "name": "Veggie Burger",
      "price": 180.0,
      "currency": "BDT",
      "rating": 4.4,
      "delivery_time": "15 - 20 mins",
      "image_url": "Burger03.jpg",
      "is_favorite": false,
      "available": true
    },
    {
      "id": 4,
      "category": 1,
      "name": "Double Cheese Burger",
      "price": 300.0,
      "currency": "BDT",
      "rating": 4.9,
      "delivery_time": "30 - 35 mins",
      "image_url": "Burger04.jpg",
      "is_favorite": true,
      "available": true
    },
    {
      "id": 5,
      "category": 1,
      "name": "Spicy Grill Burger",
      "price": 270.0,
      "currency": "BDT",
      "rating": 4.7,
      "delivery_time": "20 - 30 mins",
      "image_url": "Burger05.jpg",
      "is_favorite": false,
      "available": true
    },
    {
      "id": 6,
      "category": 2,
      "name": "Margherita Pizza",
      "price": 350.0,
      "currency": "BDT",
      "rating": 4.7,
      "delivery_time": "30 - 35 mins",
      "image_url": "Pizza01.jpg",
      "is_favorite": false,
      "available": true
    },
    {
      "id": 7,
      "category": 2,
      "name": "Pepperoni Pizza",
      "price": 400.0,
      "currency": "BDT",
      "rating": 4.8,
      "delivery_time": "30 - 40 mins",
      "image_url": "Pizza02.jpg",
      "is_favorite": true,
      "available": true
    },
    {
      "id": 8,
      "category": 2,
      "name": "BBQ Chicken Pizza",
      "price": 420.0,
      "currency": "BDT",
      "rating": 4.6,
      "delivery_time": "25 - 35 mins",
      "image_url": "Pizza03.jpg",
      "is_favorite": true,
      "available": true
    },
    {
      "id": 9,
      "category": 2,
      "name": "Veggie Pizza",
      "price": 300.0,
      "currency": "BDT",
      "rating": 4.5,
      "delivery_time": "25 - 30 mins",
      "image_url": "Pizza04.jpg",
      "is_favorite": false,
      "available": true
    },
    {
      "id": 10,
      "category": 2,
      "name": "Hawaiian Pizza",
      "price": 380.0,
      "currency": "BDT",
      "rating": 4.4,
      "delivery_time": "30 - 40 mins",
      "image_url": "Pizza05.jpg",
      "is_favorite": false,
      "available": true
    }
];

let foodCartSection = document.getElementById('foodCartSection');

let foodCart = ({id, name, price}) =>{

    return `<div class="border p-2">
                <h2 class="text-2xl"> ${name} </h2>
                <p> Price : ${price} </p>
                <button data-id="${id}" class="bg-red-500 px-3 py-1 text-white rounded add-btn"> Add to Cart </button>
            </div>`
}
foodCartSection.innerHTML = foodData.map((cart)=> foodCart(cart)).join('');

let btns = document.querySelectorAll('.add-btn');

// foodCartSection.addEventListener('click',(e)=>{
//     let getBtn = e.target.classList.contains('add-btn');

//     if(getBtn){
//         let getId = e.target.getAttribute('data-id');
//     }
// });

btns.forEach(btn => {
    btn.addEventListener('click',(e)=>{
        let getBtnId = e.target.getAttribute('data-id');
        addToCart(getBtnId);
    })
});

// ************************** Add To Cart *****************************

let cartItems = [];
let cartSection = document.getElementById('foodCart');

let cartSectionElement = (title, price) => {
    return `<div class = "border p-2 bg-red-200 mb-3">
                <h2 class="text-2xl"> ${title} </h2>
                <p> ${price} </p>
            </div>`
}

function addToCart(id){

    let cartData = foodData.find(item => item.id == id);
    let totalAmount = document.getElementById('totalAmount');
    totalAmount.innerHTML = cartItems.reduce((total, item)=> total + item.price, 0)
    cartItems.push(cartData);
    cartSection.innerHTML = cartItems.map(item => cartSectionElement(item.name, item.price)).join('');
    // if(foodData) {
    //     let {name:title, price} = cartData;
    //     cartSection.innerHTML +=`<div class = "border p-2 bg-red-200 mb-3">
    //                             <h2 class="text-2xl"> ${title} </h2>
    //                             <p> ${price} </p>
    //                         </div>`
    // }

}