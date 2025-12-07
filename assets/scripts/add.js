
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    const title = form.title.value.trim();
    const price = form.price.value.trim();
    const img = form.img.value.trim();

    if (!title || !price || !img) {
        Toastify({
            text: "Empty entry",
            duration: 5000,
            gravity: "top",
            position: "center",
            backgroundColor: "red",
        }).showToast();
        return;
    }


    const newProduct = {
        title: title,
        price: Number(price),
        img: img
    };

    
    fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newProduct)
    })
    .then(res => {
        if (!res.ok) throw new Error("Sunucu hatası!");
        return res.json();
    })
    .then(data => {
    
        Toastify({
            text: "Product added!",
            duration: 5000,
            gravity: "top",
            position: "center",
            backgroundColor: "green",
        }).showToast();

        
        form.reset();
    })
    .catch(err => {
        Toastify({
            text: "Error!",
            duration: 5000,
            gravity: "top",
            position: "center",
            backgroundColor: "red",
        }).showToast();
        console.error(err);
    });
});
