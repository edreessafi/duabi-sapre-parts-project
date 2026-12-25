let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){
        themeBtn.textContent = "Light Mode";
    }else{
        themeBtn.textContent = "Dark Mode"
    }
});

const contactForm =document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// form activating for Email contacting
contactForm.addEventListener("submit",async function(e){
    e.preventDefault();

    const formData = new FormData(contactForm);

    try{
        const response = await fetch("https://formspree.io/f/mdegvkzy",{
            method: "POST",
            body: formData,
            headers:{
                "Accept": "application/json"
            }
        });
        if(response.ok){
            formStatus.textContent = "Thank You! Your message has been sent successfully.";
            contactForm.querySelector("button").textContent= "message Sent!";// this is after send message
            formStatus.style.color ="blue";//formStatus stle after sending message
            contactForm.reset();//after all thing do 
       }else{
        formStatus.textContent = "Something went wrong. pleaase try again.";
        contactForm.querySelector("button").textContent = "Send message"
        formStatus.style.color = "red";
       }
    }catch(error){
        formStatus.textContent = "Network error. please try again.";
        formStatus.style.color = "red";
    }
});


//  const filterButtons = document.querySelectorAll(".filter-btn");
//  const partCards = document.querySelectorAll(".part-card")
//  filterButtons.forEach(function(button){
//      button.addEventListener("click",function(){
//          const filterValue = button.getAttribute("data-filter");
//          partCards.forEach(function(card){ 
//              const category = card.getAttribute("data-category");
//              if(filterValue === "All" || category === filterValue){
//                  card.style.display = "block";
//              }else{
//                  card.style.display = "none";
//              }
//          })
//      });
// });

// const filterButtons = document.querySelectorAll(".filter-btn");
// const partCards = Document.querySelectorAll(".partcard");
// const searchInput = Document.getElementById("searchInput");
// const searchBtn = Document.getElementById("searchBtn");

// let current = "All";
// function filterProducts(){
//     const searchValue = searchInput.value.toLowerCase().trim();
//     partCards.forEach(function(card){
//         const category = card.getAttribute("data-category");
//         const productName = card.querySelector("h3").textContent.toLowerCase();


//         const matchesCategory = currentFilter === "All" || category === currentFilter;
//         const matchesSearch = productName.includes(searchValue)
//         if(matchesCategory && matchesSearch){
//             card.style.display = "block";
//         }else{
//             card.style.display = "none";
//         }
//     });
// }

// filterButtons.forEach(function(button){
//     button.addEventListener("click",function() {
//         currentFilter = button.getAttribute("data-filter");
//         filterButtons.forEach(function(btn){
//             btn.classList.remove("active");
//         });
//         button.classList.add("active");
//         filterProducts();
//     });
// });
// searchInput.addEventListener("input", filterProducts);
// searchBtn.addEventListener("click",filterProducts);


const filterButtons = document.querySelectorAll(".filter-btn");
const partCards = document.querySelectorAll(".part-card");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const noResults = document.getElementById("noResults");

let currentFilter = "All";

function filterProducts() {
    const searchValue = searchInput.value.toLowerCase().trim();

    partCards.forEach(function(card) {
        const category = card.getAttribute("data-category");
        const productName = card.querySelector("h3").textContent.toLowerCase();

        const matchesCategory =
            currentFilter === "All" || category === currentFilter;

        const matchesSearch = productName.includes(searchValue);

        if (matchesCategory && matchesSearch) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });

    const visibleCards = [...partCards].filter(function(card) {
        return card.style.display !== "none";
    });

    noResults.style.display =
        visibleCards.length === 0 ? "block" : "none";
}
// practice number 1 this was very defficult


// filterButtons.forEach(function(button) {
//     button.addEventListener("click", function() {
//         currentFilter = button.getAttribute("data-filter");

//         filterButtons.forEach(function(btn) {
//             btn.classList.remove("active");
//         });

//         button.classList.add("active");

//         filterProducts();
//     });
// });
// filterButtons.forEach(function(button){
//     button.addEventListener("click",function(){
//         currentFilter = button.getAttribute("data-filter");
//         filterButtons.forEach(function(btn){
//             btn.classList.remove("active");
//         });
//         button.classList.add("active");
//         filterProducts();
//     })
// })



// practice number 2 this was very Easy



// filterButtons.forEach(function(button){
//     button.addEventListener("click",function(){
//         currentFilter = button.getAttribute("data-filter");
//         filterButtons.forEach(function(btn){
//             btn.classList.remove("active");
//         });
//         button.classList.add("active");
//         filterProducts();
//     })
// })


filterButtons.forEach(function(button){
    button.addEventListener("click",function(){
        currentFilter = button.getAttribute("data-filter");
        filterButtons.forEach(function(btn){
            btn.classList.remove("active");
        });
        button.classList.add("active");
        filterProducts();
    })
})
searchInput.addEventListener("input", filterProducts);

searchBtn.addEventListener("click", filterProducts);


