const productsBtn = document.getElementById("products-btn");
const productsSection = document.getElementById("products");
const productDatas = document.getElementById("photoCard");

const banner = document.getElementById("banner")
const info = document.getElementById("info")
const trending = document.getElementById("trending")

let productsLoaded = false;

productsBtn.addEventListener("click", async () => {

  productsSection.classList.remove("hidden");


  if (!productsLoaded) {
    await loadAllProducts();
    productsLoaded = true;
  }

  
  banner.classList.add("hidden");
  info.classList.add("hidden");
  trending.classList.aad("hidden");
  
});

const loadAllProducts = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();

  productDatas.classList.add("my-10","grid","grid-cols-1","sm:grid-cols-2","lg:grid-cols-4","gap-6");

  data.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("card", "bg-base-100", "w-full");

    div.innerHTML = `
      <figure class="h-60 bg-gray-200 p-6 flex items-center justify-center">
        <img src="${product.image}" 
             alt="${product.title}" 
             class="max-h-full object-contain"/>
      </figure>

      <div class="card-body">
        <div class="flex justify-between">
          <div class="badge badge-secondary">${product.category}</div>
          <div> ${product.rating.rate}</div>
        </div>
        <h2 class="card-title">${product.title}</h2>
        <p>${product.description.slice(0, 80)}...</p>
        <div class="card-actions justify-between">
          <button class="btn btn-primary">Shop Now</button>
          <span class="font-bold">$${product.price}</span>
        </div>
      </div>
    `;

    productDatas.appendChild(div);
  });
};
