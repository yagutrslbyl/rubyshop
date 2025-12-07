fetch("http://localhost:3000/users")
.then (res=> res.json())
.then(data=>{
    let list=document.getElementById("product-list")
    list.innerHTML="";
    data.forEach(item => {
        list.innerHTML+=`
        <div class="card">
        <img src="${item.img}">
        <h3>${item.title}</h3>
        <p>${item.price}$</p>
        </div>
        `;
    });
})