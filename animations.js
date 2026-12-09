(function () {
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    const updateBackToTop = () => {
      backToTop.classList.toggle("visible", window.scrollY > 420);
    };
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    updateBackToTop();
  }

  // 1. Scroll Progress Indicator
  const progressBar = document.getElementById("scrollProgress");
  if (progressBar) {
    window.addEventListener("scroll", () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      progressBar.style.width = Math.min(100, pct) + "%";
    });
  }

  // 2. Bento Card Cursor Spotlight Effect
  document.addEventListener("mousemove", (e) => {
    document.querySelectorAll(".bento-card").forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // 3. Magnetic CTA Buttons (Desktop)
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0, 0)";
      });
    });
  }

  // 4. GSAP + ScrollTrigger Choreography (Failsafe if offline)
  if (typeof gsap !== "undefined") {
    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Hero Mask Stagger Reveal
    if (document.querySelector(".hero-anim")) {
      gsap.from(".hero-anim", {
        y: 38,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform"
      });
    }

    // Hero Background Subtle Parallax
    if (document.querySelector(".hero-bg-img") && typeof ScrollTrigger !== "undefined") {
      gsap.to(".hero-bg-img", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-editorial",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }

    // Counter Numbers Animation
    document.querySelectorAll(".count-up").forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || "";
      const prefix = el.dataset.prefix || "";
      const obj = { val: 0 };

      const animCfg = {
        val: target,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = prefix + Math.round(obj.val) + suffix;
        }
      };

      if (typeof ScrollTrigger !== "undefined") {
        animCfg.scrollTrigger = { trigger: el, start: "top 88%", once: true };
      }
      gsap.to(obj, animCfg);
    });

    // Stagger Reveal for Bento / Article / Case Cards
    if (typeof ScrollTrigger !== "undefined") {
      document.querySelectorAll(".reveal-group").forEach((group) => {
        const children = group.querySelectorAll(".reveal-item");
        if (!children.length) return;
        gsap.from(children, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: group,
            start: "top 84%",
            once: true
          }
        });
      });

      // Clip-Path Wipe Reveal for Sub-Sections
      document.querySelectorAll(".clip-reveal").forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(12% 0% 12% 0%)",
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: { trigger: el, start: "top 85%", once: true }
        });
      });
    }
  }
})();
