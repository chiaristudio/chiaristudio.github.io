/* ============================================================
   PORTFOLIO — MAIN SCRIPT
============================================================ */


/* ============================================================
   MOBILE MENU
============================================================ */

const menuToggle =
  document.getElementById("menu-toggle");

const mobileMenu =
  document.getElementById("mobile-menu");


if (menuToggle && mobileMenu) {

  menuToggle.addEventListener(
    "click",
    () => {

      const isOpen =
        mobileMenu.classList.toggle("active");

      menuToggle.classList.toggle(
        "active",
        isOpen
      );

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    }
  );


  mobileMenu
    .querySelectorAll("a")
    .forEach((link) => {

      link.addEventListener(
        "click",
        () => {

          mobileMenu.classList.remove(
            "active"
          );

          menuToggle.classList.remove(
            "active"
          );

          menuToggle.setAttribute(
            "aria-expanded",
            "false"
          );

        }
      );

    });

}


/* ============================================================
   NAVIGAZIONE
============================================================ */

document
  .querySelectorAll("[data-nav]")
  .forEach((link) => {

    link.addEventListener(
      "click",
      (event) => {

        const href =
          link.getAttribute("href");

        if (
          !href ||
          !href.startsWith("#")
        ) {
          return;
        }

        const target =
          document.querySelector(href);

        if (!target) {
          return;
        }

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }
    );

  });


/* ============================================================
   PROJECT LINKS
============================================================ */

document
  .querySelectorAll("[data-project]")
  .forEach((link) => {

    link.addEventListener(
      "click",
      () => {

        /*
          Per ora i link rimangono normali.
          Le singole pagine progetto
          verranno costruite successivamente.
        */

      }
    );

  });


/* ============================================================
   INITIALIZE
============================================================ */

