/* =========================================================
   FORMA
   Main JavaScript
   ========================================================= */


/* =========================================================
   BASIC SETUP
   ========================================================= */

"use strict";


const prefersReducedMotion =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


/* =========================================================
   NAVIGATION
   ========================================================= */

const nav =
  document.getElementById("nav");

const navToggle =
  document.getElementById("navToggle");

const navLinks =
  document.getElementById("navLinks");


function updateNavigation() {

  if (!nav) return;

  /*
     Important:

     We ONLY change the appearance of the existing
     navigation.

     We do NOT create a new navigation.
     We do NOT animate it from the top.

     This prevents the ugly "something popping from
     above" effect while scrolling.
  */

  if (window.scrollY > 45) {

    nav.classList.add("is-scrolled");

  } else {

    nav.classList.remove("is-scrolled");

  }

}


window.addEventListener(
  "scroll",
  updateNavigation,
  {
    passive: true
  }
);


updateNavigation();


/* =========================================================
   MOBILE MENU
   ========================================================= */

function closeMobileMenu() {

  if (!navToggle || !navLinks) return;

  navToggle.classList.remove("is-open");

  navLinks.classList.remove("is-open");

  navToggle.setAttribute(
    "aria-expanded",
    "false"
  );

  navToggle.setAttribute(
    "aria-label",
    "Open menu"
  );

  document.body.style.overflow = "";

}


if (navToggle && navLinks) {

  navToggle.addEventListener(
    "click",
    () => {

      const isOpen =
        navLinks.classList.toggle(
          "is-open"
        );

      navToggle.classList.toggle(
        "is-open",
        isOpen
      );

      navToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      navToggle.setAttribute(
        "aria-label",
        isOpen
          ? "Close menu"
          : "Open menu"
      );

      document.body.style.overflow =
        isOpen
          ? "hidden"
          : "";

    }
  );


  navLinks
    .querySelectorAll("a")
    .forEach(link => {

      link.addEventListener(
        "click",
        closeMobileMenu
      );

    });

}

document
  .querySelectorAll(
    'a[href^="#"]'
  )
  .forEach(link => {

    link.addEventListener(
      "click",
      event => {

        const targetId =
          link.getAttribute("href");

        if (
          !targetId ||
          targetId === "#"
        ) {
          return;
        }

        const target =
          document.querySelector(
            targetId
          );

        if (!target) return;

        event.preventDefault();

        const navHeight =
          nav
            ? nav.offsetHeight
            : 0;

        const targetPosition =
          target.getBoundingClientRect().top +
          window.scrollY -
          navHeight -
          10;

        window.scrollTo({

          top: targetPosition,

          behavior:
            prefersReducedMotion
              ? "auto"
              : "smooth"

        });

      }
    );

  });

const revealElements =
  document.querySelectorAll(
    ".reveal"
  );


if (
  "IntersectionObserver" in window &&
  !prefersReducedMotion
) {

  const revealObserver =
    new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (
            entry.isIntersecting
          ) {

            entry.target.classList.add(
              "is-visible"
            );

            revealObserver.unobserve(
              entry.target
            );

          }

        });

      },
      {
        threshold: 0.08,

        rootMargin:
          "0px 0px -60px 0px"
      }
    );


  revealElements.forEach(
    element => {

      revealObserver.observe(
        element
      );

    }
  );

} else {

  revealElements.forEach(
    element => {

      element.classList.add(
        "is-visible"
      );

    }
  );

}

const projectModal =
  document.getElementById(
    "projectModal"
  );

const modalClose =
  document.getElementById(
    "modalClose"
  );

const modalImage =
  document.getElementById(
    "modalImage"
  );

const modalTitle =
  document.getElementById(
    "modalTitle"
  );

const modalType =
  document.getElementById(
    "modalType"
  );

const modalDescription =
  document.getElementById(
    "modalDescription"
  );

const modalLocation =
  document.getElementById(
    "modalLocation"
  );

const modalYear =
  document.getElementById(
    "modalYear"
  );


const projectData = {

  "casa-nera": {

    title: "Casa Nera",

    type: "Residential Interior",

    description:
      "A warm, sculptural residence shaped by natural materials, soft light, and quiet geometry. The design focuses on creating a calm environment that feels refined without becoming excessive.",

    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2200&q=85",

    location:
      "Kathmandu, Nepal",

    year:
      "2026"

  },


  "atelier-27": {

    title: "Atelier 27",

    type: "Modern Workspace",

    description:
      "A refined workspace balancing functionality, natural light, and architectural character. Every element is designed to support focused work while keeping the environment warm and human.",

    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=85",

    location:
      "Kathmandu, Nepal",

    year:
      "2026"

  },


  "villa-terra": {

    title: "Villa Terra",

    type: "Private Residence",

    description:
      "A contemporary retreat built around stone, timber, concrete, and natural light. The project creates a strong connection between architecture, landscape, and everyday living.",

    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2200&q=85",

    location:
      "Kathmandu, Nepal",

    year:
      "2026"

  }

};


function openProject(projectId) {

  if (
    !projectModal ||
    !projectData[projectId]
  ) {
    return;
  }


  const project =
    projectData[projectId];


  modalImage.src =
    project.image;

  modalImage.alt =
    project.title;


  modalTitle.textContent =
    project.title;

  modalType.textContent =
    project.type;

  modalDescription.textContent =
    project.description;

  modalLocation.textContent =
    project.location;

  modalYear.textContent =
    project.year;


  projectModal.classList.add(
    "is-open"
  );


  projectModal.setAttribute(
    "aria-hidden",
    "false"
  );


  document.body.classList.add(
    "modal-open"
  );


  if (modalClose) {

    modalClose.focus();

  }

}


function closeProject() {

  if (!projectModal) return;


  projectModal.classList.remove(
    "is-open"
  );


  projectModal.setAttribute(
    "aria-hidden",
    "true"
  );


  document.body.classList.remove(
    "modal-open"
  );

}


/* PROJECT BUTTONS */

document
  .querySelectorAll(
    ".project__link"
  )
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const project =
          button.closest(
            ".project"
          );

        if (!project) return;

        const projectId =
          project.dataset.project;

        openProject(
          projectId
        );

      }
    );

  });


/* CLOSE BUTTON */

if (modalClose) {

  modalClose.addEventListener(
    "click",
    closeProject
  );

}


/* CLICK BACKDROP */

if (projectModal) {

  projectModal.addEventListener(
    "click",
    event => {

      if (
        event.target.hasAttribute(
          "data-close-modal"
        )
      ) {

        closeProject();

      }

    }
  );

}


/* ESCAPE KEY */

document.addEventListener(
  "keydown",
  event => {

    if (
      event.key === "Escape" &&
      projectModal &&
      projectModal.classList.contains(
        "is-open"
      )
    ) {

      closeProject();

    }

  }
);


/* =========================================================
   MODAL CONTACT BUTTON
   ========================================================= */

const modalContact =
  document.getElementById(
    "modalContact"
  );


if (modalContact) {

  modalContact.addEventListener(
    "click",
    () => {

      closeProject();

    }
  );

}

const backToTop =
  document.getElementById(
    "backToTop"
  );


function updateBackToTop() {

  if (!backToTop) return;


  if (window.scrollY > 700) {

    backToTop.classList.add(
      "is-visible"
    );

  } else {

    backToTop.classList.remove(
      "is-visible"
    );

  }

}


window.addEventListener(
  "scroll",
  updateBackToTop,
  {
    passive: true
  }
);


if (backToTop) {

  backToTop.addEventListener(
    "click",
    () => {

      window.scrollTo({

        top: 0,

        behavior:
          prefersReducedMotion
            ? "auto"
            : "smooth"

      });

    }
  );

}


updateBackToTop();

const contactForm =
  document.getElementById(
    "contactForm"
  );

const formSuccess =
  document.getElementById(
    "formSuccess"
  );

const submitButton =
  document.getElementById(
    "submitButton"
  );


function showFieldError(
  field,
  message
) {

  const wrapper =
    field.closest(
      ".field"
    );

  if (!wrapper) return;


  wrapper.classList.add(
    "has-error"
  );


  const error =
    wrapper.querySelector(
      ".field__error"
    );


  if (error) {

    error.textContent =
      message;

  }

}


function clearFieldError(field) {

  const wrapper =
    field.closest(
      ".field"
    );

  if (!wrapper) return;


  wrapper.classList.remove(
    "has-error"
  );


  const error =
    wrapper.querySelector(
      ".field__error"
    );


  if (error) {

    error.textContent = "";

  }

}


function validateForm() {

  if (!contactForm) {
    return false;
  }


  let valid = true;


  const name =
    document.getElementById(
      "name"
    );


  const email =
    document.getElementById(
      "email"
    );


  const type =
    document.getElementById(
      "type"
    );


  const message =
    document.getElementById(
      "message"
    );


  /* NAME */

  clearFieldError(name);

  if (
    !name.value.trim()
  ) {

    showFieldError(
      name,
      "Please enter your name."
    );

    valid = false;

  }


  /* EMAIL */

  clearFieldError(email);

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


  if (
    !email.value.trim()
  ) {

    showFieldError(
      email,
      "Please enter your email."
    );

    valid = false;

  } else if (
    !emailPattern.test(
      email.value.trim()
    )
  ) {

    showFieldError(
      email,
      "Please enter a valid email."
    );

    valid = false;

  }


  /* PROJECT TYPE */

  clearFieldError(type);

  if (
    !type.value
  ) {

    showFieldError(
      type,
      "Please select a project type."
    );

    valid = false;

  }


  /* MESSAGE */

  clearFieldError(message);

  if (
    message.value.trim().length < 10
  ) {

    showFieldError(
      message,
      "Tell us a little more about the project."
    );

    valid = false;

  }


  return valid;

}


if (contactForm) {

  contactForm.addEventListener(
    "submit",
    event => {

      event.preventDefault();


      if (!validateForm()) {

        return;

      }


      if (submitButton) {

        submitButton.disabled =
          true;

        const label =
          submitButton.querySelector(
            "span:first-child"
          );

        if (label) {

          label.textContent =
            "Preparing...";

        }

      }


      /*
         Demo behavior.

         This does NOT pretend that an email
         was actually sent.

         Connect this form to Formspree,
         EmailJS, your own backend, etc.
         when putting the portfolio online.
      */

      setTimeout(
        () => {

          if (formSuccess) {

            formSuccess.classList.add(
              "is-shown"
            );

          }


          contactForm.reset();


          if (submitButton) {

            submitButton.disabled =
              false;

            const label =
              submitButton.querySelector(
                "span:first-child"
              );

            if (label) {

              label.textContent =
                "Send inquiry";

            }

          }


          setTimeout(
            () => {

              if (formSuccess) {

                formSuccess.classList.remove(
                  "is-shown"
                );

              }

            },
            6000
          );

        },
        700
      );

    }
  );


  /*
     Clear validation errors while typing.
  */

  contactForm
    .querySelectorAll(
      "input, textarea, select"
    )
    .forEach(field => {

      field.addEventListener(
        "input",
        () => {

          clearFieldError(
            field
          );

        }
      );


      field.addEventListener(
        "change",
        () => {

          clearFieldError(
            field
          );

        }
      );

    });

}

const year =
  document.getElementById(
    "year"
  );


if (year) {

  year.textContent =
    new Date().getFullYear();

}

document
  .querySelectorAll(
    "img"
  )
  .forEach(image => {

    image.addEventListener(
      "error",
      () => {

        image.style.opacity =
          "0.5";

      }
    );

  });


window.addEventListener(
  "resize",
  () => {

    if (
      window.innerWidth > 950
    ) {

      closeMobileMenu();

    }

  }
);