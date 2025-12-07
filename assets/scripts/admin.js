document.addEventListener("DOMContentLoaded", () => {

    function loadProducts() {
        fetch("http://localhost:3000/users")
            .then(res => res.json())
            .then(data => {
                let list = document.getElementById("product-list");
                list.innerHTML = "";

                data.forEach(item => {
                    list.innerHTML += `
                        <div class="card">
                            <img src="${item.img}" alt="">
                            <h3>${item.title}</h3>
                            <p>${item.price}$</p>

                            <button class="delete-btn" data-id="${item.id}">
                                Delete
                            </button>
                        </div>
                    `;
                });

                addDeleteEvents();
            });
    }

    function addDeleteEvents() {
        const buttons = document.querySelectorAll(".delete-btn");

        buttons.forEach(btn => {
            btn.addEventListener("click", function () {

                const id = this.dataset.id;
                console.log("Silinən ID:", id);  

                fetch(`http://localhost:3000/users/${id}`, {
                    method: "DELETE"
                })
                .then(res => {
                    console.log("Status:", res.status); 

                    if (res.ok) {
                        loadProducts();
                    } else {
                        alert("Silinmə zamanı xəta baş verdi!");
                    }
                });
            });
        });
    }

    loadProducts();
});
