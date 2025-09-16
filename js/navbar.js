     const hamburger = document.getElementById("hamburger");
      const navLeft = document.querySelector(".nav-left");
      const dropdowns = document.querySelectorAll(".dropdown");

      hamburger.addEventListener("click", () => {
        navLeft.classList.toggle("open-mobile");
      });

      dropdowns.forEach((drop) => {
        const btn = drop.querySelector(".dropbtn");
        btn.addEventListener("click", (e) => {
          if (window.innerWidth <= 768) {
            e.preventDefault();
            drop.classList.toggle("open");
          }
        });
      });