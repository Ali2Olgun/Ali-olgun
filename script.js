
document.addEventListener("DOMContentLoaded", () => {
    
   
    if (window.location.pathname.endsWith("index.html") || window.location.pathname === "/") {
        alert("PortCity Tanıtım Sitesine Hoş Geldiniz");
    }

  
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("mouseover", () => {
            link.style.color = "#e74c3c"; // Yazı rengi değişir
        });
        link.addEventListener("mouseout", () => {
            link.style.color = ""; // Eski haline döner
        });

        
        link.addEventListener("click", function() {
            navLinks.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // (click)
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");
        });
    }

    // 6️Dinamik Aktivite Listesi (
    
    const activities = [
      "Tekne Turu",
      "Dalış Deneyimi",
      "Marina Restoranları",
      "Gün Batımı Yürüyüşü"
    ];

    const activityUl = document.getElementById("activity-list");
    const infoBox = document.getElementById("info-box");

    if (activityUl) {
        
        activities.forEach(item => {
            let li = document.createElement("li");
            li.textContent = item;
            li.className = "activity-card";

            
            li.addEventListener("mouseover", () => {
                if(item === "Tekne Turu") infoBox.textContent = "→ PortCity koylarını keşfedin";
                else if(item === "Dalış Deneyimi") infoBox.textContent = "→ Sualtı dünyasını keşfedin";
                else if(item === "Marina Restoranları") infoBox.textContent = "→ Taze deniz ürünlerini tadın";
                else infoBox.textContent = "→ Manzaranın tadını çıkarın";
            });

            li.addEventListener("mouseout", () => {
                infoBox.textContent = "Keşfetmek için bir aktivitenin üzerine gelin.";
            });

            
            li.addEventListener("click", () => {
                window.location.href = "https://www.google.com/search?q=" + item;
            });

            activityUl.appendChild(li);
        });
    }

    
    let likeCount = 0; // Global değişken
    const likeBtn = document.getElementById("like-btn");
    const likeDisplay = document.getElementById("like-count");
    
    if (likeBtn) {
        likeBtn.addEventListener("click", () => {
            likeCount++; // Sayaç artar
            likeDisplay.textContent = likeCount; // Sayfada gösterilir
        });
    }

   
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Sayfa yenilenmesini engeller
            
            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const message = document.getElementById("message").value;

            if (name === "" || email === "" || message === "") {
                alert("Lütfen tüm alanları doldurunuz!"); // Boş alan uyarısı
            } else {
                alert("Mesajınız başarıyla gönderildi"); // Başarı mesajı
                contactForm.reset();
            }
        });
    }

   
    const zoomImg = document.getElementById("zoom-img");
    if (zoomImg) {
        zoomImg.addEventListener("click", () => {
            zoomImg.classList.toggle("img-zoom");
        });
    }

});
