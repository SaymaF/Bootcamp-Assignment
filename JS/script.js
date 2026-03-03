const loadData = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();

  const cardDatas = document.getElementById("photoCard");

  cardDatas.classList.add("my-10","grid","grid-cols-1","sm:grid-cols-2","lg:grid-cols-3","gap-6"
  );

  data.forEach(product => {
  if (product.category === "men's clothing" && 
      product.rating.rate > 3) {

    const div = document.createElement("div");
    div.classList.add("card", "bg-base-100", "w-full");

    div.innerHTML = `
    
      <figure class="h-60 bg-gray-200 p-6 flex items-center justify-center">
        <img 
          src="${product.image}" 
             alt="${product.title}" 
             class="max-h-full object-contain"
         />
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
       </div>`;

    cardDatas.appendChild(div);
  }
});


  
};

loadData();