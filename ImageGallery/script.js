      const images = document.querySelectorAll(".gallery img");
      const lightbox = document.getElementById("lightbox");
      const lightboxImg = document.getElementById("lightbox-img");

      let current = 0;

      images.forEach((img, index) => {
        img.addEventListener("click", () => {
          current = index;
          showImage();
          lightbox.style.display = "flex";
        });
      });

      function showImage() {
        lightboxImg.src = images[current].src;
      }

      document.querySelector(".close").onclick = () => {
        lightbox.style.display = "none";
      };

      document.getElementById("next").onclick = () => {
        current = (current + 1) % images.length;
        showImage();
      };

      document.getElementById("prev").onclick = () => {
        current = (current - 1 + images.length) % images.length;
        showImage();
      };