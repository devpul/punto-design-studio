// ANIMASI HERO CONTENT START
const tl = gsap.timeline({
  defaults: {
    duration: 0.8,
    ease: "power2.out"
  }
});


tl
.fromTo(
  ".intro__eyebrow",
  {
    y: 40,
    opacity: 0
  },
  {
    y: 0,
    opacity: 1
  }
)
.fromTo(
  ".intro__title",
  {
    y: 40,
    opacity: 0
  },
  {
    y: 0,
    opacity: 1
  }
)
.fromTo(
  ".intro__bottom",
  {
    y: 20,
    opacity: 0
  },
  {
    y: 0,
    opacity: 1
  },
  "-=0.4"
);



gsap.fromTo(
  ".text",
  {
    y: 50,
    opacity: 0,
  },
  {
    y: 0,
    opacity: 1,
    duration: 1.4,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".text",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  }
);

// ANIMASI HERO CONTENT END


// ANIMASI IMAGE (SCROLL TRIGGER) START
// gsap.utils.toArray(".project-card").forEach((panel) => {
//   gsap.from(panel, {
//     x: -80,
//     opacity: 0.1,
//     duration: 1.5,
//     ease: "power3.out",
//     scrollTrigger: {
//       trigger: panel,
//       start: "top 90%", // mulai animasi saat bagian atas panel menyentuh 85% tinggi layar
//       toggleActions: "play none"
//     }
//   });
// });



gsap.registerPlugin(ScrollTrigger);

const ctx = gsap.context(() => {
  const cards = gsap.utils.toArray(".project-card");

  gsap.set(cards, {
    autoAlpha: 0,
    x: -35,
    scale: 0.97
  });

  ScrollTrigger.batch(cards, {
    start: "top 88%",
    once: true,

    onEnter: (batch) => {
      gsap.to(batch, {
        autoAlpha: 1,
        x: 0,
        scale: 1,

        duration: 0.85,
        ease: "power3.out",

        stagger: {
          each: 0.14,
          from: "start"
        },

        overwrite: "auto",

        onComplete() {
          gsap.set(batch, {
            clearProps: "transform,opacity,visibility"
          });
        }
      });
    }
  });
});


// Cleanup jika digunakan dalam lifecycle framework
// ctx.revert();

// ANIMASI IMAGE (SCROLL TRIGGER) END



const btnFilters = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
// target
const projectTotal = document.querySelectorAll("[data-count]");

// LOGIC COUNT PROJECT
function countTotalProjects() {
  const total = `0` + projectCards.length;

  projectTotal.forEach((p) => {
    p.textContent = total;
  });
}

countTotalProjects();

// function updateCount()
// {
//   // hitung seluruh project
//   const totalProjects = projectCards.length;
  
//   // hitung kategori "residential"
//   const residentialCount = [...projectCards].filter((card) => {
//     return card.dataset.category === "residential";
//   });

//   // hitung kategori "interior"
//   const interiorCount = [...projectCards].filter((card) => {
//     return card.dataset.category === "interior";
//   });

//   // update angka
//   btnFilters.forEach((btn) => {
//     const filter = btn.dataset.filter;
//     const countElement = btn.querySelector('[data-count]');
//     console.log(countElement);
    
//   }); 
// }

// jalankan fungsi
// updateCount();

// LOGIC FILTER
btnFilters.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedFilter = btn.dataset.filter;

    // Update active button
    btnFilters.forEach((button) => {
      button.classList.toggle("is-active", button === btn);
    });

    // Filter project cards
    projectCards.forEach((card) => {
      const category = card.dataset.category;

      const shouldHide =
        selectedFilter !== "all" &&
        selectedFilter !== category;2

      card.classList.toggle("is-hidden", shouldHide);
    });

    // Recalculate ScrollTrigger positions
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  });
});


