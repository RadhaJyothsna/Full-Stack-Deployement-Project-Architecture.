const products = [
{
name:"Laptop",
price:"₹50,000",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
},
{
name:"Smartphone",
price:"₹20,000",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
},
{
name:"Headphones",
price:"₹2,000",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
}
];

const productContainer = document.getElementById("products");

products.forEach(product => {
productContainer.innerHTML += `
<div class="card">
<img src="${product.image}" alt="">
<h2>${product.name}</h2>
<p class="price">${product.price}</p>
<button>Buy Now</button>
</div>
`;
});