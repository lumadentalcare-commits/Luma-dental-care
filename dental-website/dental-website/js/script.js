/* ==========================================================================
   LUMA DENTAL — Shared JavaScript
   Vanilla JS only — no dependencies
   ========================================================================== */

/* ---------- Appointment API ---------- */
const APPOINTMENTS_API_URL = "http://localhost:5000/api/appointments";

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Page load veil ---------- */
  const veil = document.querySelector(".page-veil");

  if (veil) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        veil.classList.add("hide");
      }, 150);
    });
  }


  /* ---------- Fade-out on internal navigation ---------- */
  document.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");

    if (href && href.endsWith(".html") && !link.target) {
      link.addEventListener("click", (e) => {
        e.preventDefault();

        document.body.classList.add("fade-out");

        setTimeout(() => {
          window.location.href = href;
        }, 220);
      });
    }
  });


  /* ---------- Sticky header on scroll ---------- */
  const header = document.querySelector(".site-header");

  const onScrollHeader = () => {
    if (!header) return;

    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  onScrollHeader();

  window.addEventListener("scroll", onScrollHeader, {
    passive: true
  });


  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.querySelector(".hamburger");
  const mobileNav = document.querySelector(".mobile-nav");

  if (hamburger && mobileNav) {

    hamburger.addEventListener("click", () => {

      const isOpen = hamburger.classList.toggle("open");

      mobileNav.classList.toggle("open", isOpen);

      hamburger.setAttribute(
        "aria-expanded",
        String(isOpen)
      );
    });


    mobileNav.querySelectorAll("a").forEach((a) => {

      a.addEventListener("click", () => {

        hamburger.classList.remove("open");

        mobileNav.classList.remove("open");

        hamburger.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });
  }


  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");

  if (revealEls.length) {

    const revealObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("in-view");

            revealObserver.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px"
      }
    );

    revealEls.forEach((el) => {
      revealObserver.observe(el);
    });
  }


  /* ---------- Smile arc divider ---------- */
  const arcs = document.querySelectorAll(".smile-divider");

  if (arcs.length) {

    const arcObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("in-view");

            arcObserver.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.4
      }
    );

    arcs.forEach((el) => {
      arcObserver.observe(el);
    });
  }


  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll("[data-count]");

  if (counters.length) {

    const animateCounter = (el) => {

      const target = parseInt(
        el.getAttribute("data-count"),
        10
      );

      const duration = 1600;

      const start = performance.now();

      const step = (now) => {

        const progress = Math.min(
          (now - start) / duration,
          1
        );

        const eased =
          1 - Math.pow(1 - progress, 3);

        el.textContent =
          Math.floor(eased * target);

        if (progress < 1) {

          requestAnimationFrame(step);

        } else {

          el.textContent = target;

        }
      };

      requestAnimationFrame(step);
    };


    const counterObserver =
      new IntersectionObserver(
        (entries) => {

          entries.forEach((entry) => {

            if (entry.isIntersecting) {

              animateCounter(entry.target);

              counterObserver.unobserve(
                entry.target
              );
            }

          });

        },
        {
          threshold: 0.6
        }
      );


    counters.forEach((el) => {
      counterObserver.observe(el);
    });
  }


  /* ---------- Testimonial slider ---------- */
  const track =
    document.querySelector(".testimonial-slides");

  if (track) {

    const slides = track.children;

    const dotsWrap =
      document.querySelector(".t-dots");

    const prevBtn =
      document.querySelector(".t-arrow.prev");

    const nextBtn =
      document.querySelector(".t-arrow.next");

    let index = 0;

    let timer;


    if (dotsWrap) {

      dotsWrap.innerHTML = "";

      Array.from(slides).forEach((_, i) => {

        const dot =
          document.createElement("button");

        dot.setAttribute(
          "aria-label",
          `Go to review ${i + 1}`
        );

        if (i === 0) {
          dot.classList.add("active");
        }

        dot.addEventListener("click", () => {
          goTo(i);
        });

        dotsWrap.appendChild(dot);
      });
    }


    function update() {

      track.style.transform =
        `translateX(-${index * 100}%)`;


      if (dotsWrap) {

        Array.from(
          dotsWrap.children
        ).forEach((dot, i) => {

          dot.classList.toggle(
            "active",
            i === index
          );

        });
      }
    }


    function goTo(i) {

      index =
        (i + slides.length) %
        slides.length;

      update();

      resetTimer();
    }


    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(() => {
        goTo(index + 1);
      }, 6000);
    }
    if (nextBtn) {
      nextBtn.addEventListener(
        "click",
        () => goTo(index + 1)
      );
    }
    if (prevBtn) {

      prevBtn.addEventListener(
        "click",
        () => goTo(index - 1)
      );
    }
    resetTimer();
  }
  /* ---------- Blog filter + search ---------- */
  const filterBtns =
    document.querySelectorAll(".filter-btn");

  const blogCards =
    document.querySelectorAll("[data-category]");

  const searchInput =
    document.querySelector(".blog-search input");

  const noResults =
    document.querySelector(".no-results");

  let activeCategory = "all";


  function applyBlogFilter() {

    const query =
      (searchInput
        ? searchInput.value
        : ""
      )
        .trim()
        .toLowerCase();


    let visibleCount = 0;


    blogCards.forEach((card) => {

      const category =
        card.getAttribute("data-category");

      const title =
        (
          card.getAttribute("data-title") || ""
        ).toLowerCase();


      const matchesCategory =
        activeCategory === "all" ||
        category === activeCategory;


      const matchesQuery =
        !query ||
        title.includes(query);


      const visible =
        matchesCategory &&
        matchesQuery;


      card.style.display =
        visible ? "" : "none";


      if (visible) {
        visibleCount++;
      }

    });


    if (noResults) {

      noResults.classList.toggle(
        "show",
        visibleCount === 0
      );

    }
  }


  if (filterBtns.length) {

    filterBtns.forEach((btn) => {

      btn.addEventListener("click", () => {

        filterBtns.forEach((b) => {
          b.classList.remove("active");
        });


        btn.classList.add("active");


        activeCategory =
          btn.getAttribute("data-filter");


        applyBlogFilter();

      });

    });
  }


  if (searchInput) {

    searchInput.addEventListener(
      "input",
      applyBlogFilter
    );

  }


  /* ==========================================================
     CONTACT / APPOINTMENT FORM
     ========================================================== */

  const form =
    document.querySelector(
      ".appointment-form form"
    );


  if (form) {

    const successBox =
      document.querySelector(".form-success");


    const submitBtn =
      form.querySelector(
        '[type="submit"]'
      );


    let errorBox =
      document.querySelector(".form-error");


    /* ---------- Create error box if missing ---------- */
    if (!errorBox) {

      errorBox =
        document.createElement("div");

      errorBox.className =
        "form-error";

      errorBox.setAttribute(
        "role",
        "alert"
      );

      errorBox.style.display =
        "none";

      form.prepend(errorBox);
    }


    /* ---------- Validation rules ---------- */
    const validators = {

      fullName: (value) => {

        return (
          value.trim().length >= 3 ||
          "Please enter your full name."
        );

      },


      phone: (value) => {

        return (
          /^[0-9+\-\s()]{7,16}$/.test(
            value.trim()
          ) ||
          "Enter a valid phone number."
        );

      },


      email: (value) => {

        return (
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            value.trim()
          ) ||
          "Enter a valid email address."
        );

      },


      date: (value) => {

        return (
          value.trim().length > 0 ||
          "Please choose a preferred date."
        );

      },


      time: (value) => {

        return (
          value.trim().length > 0 ||
          "Please choose a preferred time."
        );

      },


      service: (value) => {

        return (
          value.trim().length > 0 ||
          "Please select a service."
        );

      },


      message: () => true
    };


    /* ---------- Show field error ---------- */
    function showError(field, message) {

      const wrap =
        field.closest(".form-field");


      if (!wrap) return;


      wrap.classList.toggle(
        "invalid",
        !!message
      );


      const errorMessage =
        wrap.querySelector(".err-msg");


      if (errorMessage) {

        errorMessage.textContent =
          message === true || !message
            ? ""
            : message;

      }

    }


    /* ---------- Validate field ---------- */
    function validateField(field) {

      const rule =
        validators[field.name];


      if (!rule) {
        return true;
      }


      const result =
        rule(field.value);


      showError(
        field,
        result === true
          ? ""
          : result
      );


      return result === true;
    }


    /* ---------- Form error ---------- */
    function setFormError(message) {

      if (!message) {

        errorBox.style.display =
          "none";

        errorBox.textContent = "";

      } else {

        errorBox.textContent =
          message;

        errorBox.style.display =
          "block";

      }

    }


    /* ---------- Loading state ---------- */
    function setLoading(isLoading) {

      if (!submitBtn) return;


      submitBtn.disabled =
        isLoading;


      submitBtn.classList.toggle(
        "loading",
        isLoading
      );


      if (isLoading) {

        submitBtn.dataset.originalText =
          submitBtn.dataset.originalText ||
          submitBtn.textContent;


        submitBtn.textContent =
          "Submitting…";

      } else if (
        submitBtn.dataset.originalText
      ) {

        submitBtn.textContent =
          submitBtn.dataset.originalText;

      }

    }


    /* ---------- Live validation ---------- */
    form
      .querySelectorAll(
        "input, select, textarea"
      )
      .forEach((field) => {

        field.addEventListener(
          "blur",
          () => {
            validateField(field);
          }
        );


        field.addEventListener(
          "input",
          () => {

            const wrapper =
              field.closest(".form-field");


            if (
              wrapper &&
              wrapper.classList.contains(
                "invalid"
              )
            ) {

              validateField(field);

            }

          }
        );

      });


    /* ==========================================================
       SUBMIT APPOINTMENT
       ========================================================== */

    form.addEventListener(
      "submit",
      async (event) => {

        event.preventDefault();


        /* Clear previous error */
        setFormError("");


        /* ---------- Validate all fields ---------- */
        let valid = true;


        form
          .querySelectorAll(
            "input, select, textarea"
          )
          .forEach((field) => {

            if (!validateField(field)) {

              valid = false;

            }

          });


        if (!valid) {

          const firstInvalid =
            form.querySelector(
              ".form-field.invalid input, " +
              ".form-field.invalid select, " +
              ".form-field.invalid textarea"
            );


          if (firstInvalid) {
            firstInvalid.focus();
          }


          return;
        }


        /* ---------- Get form data ---------- */
        const formData =
          new FormData(form);


        const date =
          (
            formData.get("date") || ""
          )
            .toString()
            .trim();


        const time =
          (
            formData.get("time") || ""
          )
            .toString()
            .trim();


        /* ---------- Create backend payload ---------- */
        const payload = {

          full_name:
            (
              formData.get("fullName") || ""
            )
              .toString()
              .trim(),


          phone:
            (
              formData.get("phone") || ""
            )
              .toString()
              .trim(),


          email:
            (
              formData.get("email") || ""
            )
              .toString()
              .trim(),


          preferred_date:
            time
              ? `${date} ${time}`
              : date,


          service:
            (
              formData.get("service") || ""
            )
              .toString()
              .trim(),


          message:
            (
              formData.get("message") || ""
            )
              .toString()
              .trim()

        };


        /* ---------- Debug payload ---------- */
        console.log(
          "Sending appointment:",
          payload
        );


        /* ---------- Start loading ---------- */
        setLoading(true);


        try {

          console.log(
            "Sending request to:",
            APPOINTMENTS_API_URL
          );


          /* ---------- Send to backend ---------- */
          const response =
            await fetch(
              APPOINTMENTS_API_URL,
              {
                method: "POST",

                headers: {
                  "Content-Type":
                    "application/json"
                },

                body:
                  JSON.stringify(payload)
              }
            );


          console.log(
            "Backend response status:",
            response.status
          );


          /* ---------- Read response ---------- */
          const data =
            await response
              .json()
              .catch(() => null);


          console.log(
            "Backend response:",
            data
          );


          /* ---------- Handle backend error ---------- */
          if (
            !response.ok ||
            !data ||
            !data.success
          ) {

            throw new Error(
              (
                data &&
                data.message
              ) ||
              `Request failed (${response.status})`
            );

          }


          /* ---------- Success ---------- */
          if (successBox) {

            successBox.classList.add(
              "show"
            );


            successBox.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });

          }


          /* Reset form */
          form.reset();


          /* Remove validation errors */
          form
            .querySelectorAll(
              ".form-field.invalid"
            )
            .forEach((field) => {

              field.classList.remove(
                "invalid"
              );

            });


        } catch (error) {

          console.error(
            "Appointment submission failed:",
            error
          );


          /* ---------- Show useful error ---------- */
          setFormError(
            "Something went wrong submitting your request. Please try again or call us directly."
          );


        } finally {

          /* ---------- Stop loading ---------- */
          setLoading(false);

        }

      }
    );

  }


  /* ---------- Scroll-to-top button ---------- */
  const scrollTopBtn =
    document.querySelector(
      ".scroll-top"
    );


  if (scrollTopBtn) {

    window.addEventListener(
      "scroll",
      () => {

        scrollTopBtn.classList.toggle(
          "show",
          window.scrollY > 480
        );

      },
      {
        passive: true
      }
    );


    scrollTopBtn.addEventListener(
      "click",
      () => {

        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });

      }
    );

  }

});