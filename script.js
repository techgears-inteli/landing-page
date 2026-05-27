// HEADER - TOGGLE MENU

let menuToggle = document.querySelector(".menuToggle");
let header = document.querySelector("header");
menuToggle.onclick = function () {
  header.classList.toggle("active");
};

// HEADER - SCROLL

window.addEventListener("scroll", function () {
  var header = document.querySelector("header");
  let home = document.querySelector(".home");

  // sticky só funciona em telas maiores que 1200px (onde o menuToggle não aparece)
  if (window.innerWidth > 1200) {
    header.classList.toggle("sticky", window.scrollY > home.scrollHeight * 0.8);
  }
});

// HEADER - ACTIVE SECTION

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header nav ul li a");

window.addEventListener("scroll", function () {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// CONTACT PAGE EMAIL

function formatPhone(value) {
  let digits = value.replace(/\D/g, "");

  if (digits.startsWith("55") && digits.length >= 12) {
    digits = digits.slice(2);
  }

  if (digits.length < 10) {
    alert("Por favor, informe o telefone com DDD. Ex: (11) 91234-5678");
    return null;
  }

  let ddd = digits.slice(0, 2);
  let number = digits.slice(2);

  if (number.length === 8) {
    number = "9" + number;
  }

  const part1 = number.slice(0, 5);
  const part2 = number.slice(5, 9);

  return `+55 (${ddd}) ${part1}-${part2}`;
}

window.onload = function () {
  emailjs.init("CEoc4jv105U0YVWkk");
  const form = document.querySelector("form");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const phone = formatPhone(document.getElementById("phone").value);
    if (!phone) return;

    const templateParams = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: phone,
      description: document.getElementById("description").value,
    };

    emailjs.send("service_pladk98", "template_cxlgba7", templateParams).then(
      function (response) {
        alert("Email sent successfully!");
      },
      function (error) {
        alert("Failed to send email. Check console for details.");
        console.error("FAILED...", error);
      },
    );
  });
};

// BACK TO HOME FIXED BUTTON

let sec = document.querySelectorAll("section");
let links = document.querySelectorAll("ul li a");

window.onscroll = () => {
  sec.forEach((section) => {
    let top = window.scrollY;
    let offset = section.offsetTop - 60;
    let height = section.offsetHeight;
    let id = section.getAttribute("id");

    if (top >= offset && top < offset + height) {
      links.forEach((link) => {
        link.classList.remove("active");
        document
          .querySelector("ul li a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });
};

const btn = document.getElementById("btnTop");

btn.addEventListener("click", function () {
  window.scrollTo(0, 0);
});

document.addEventListener("scroll", ocultar);

function ocultar() {
  if (window.scrollY > 10) {
    btn.style.display = "flex";
  } else {
    btn.style.display = "none";
  }
}

ocultar();

function aparecerTextoSubir() {
  if (window.screen.width >= 900) {
    setTimeout(() => {
      document.getElementById("btnTop").innerHTML =
        '<ion-icon name="arrow-up-outline"></ion-icon> &nbsp; Início';
    }, 200);
  }
}

function resetSubir() {
  setTimeout(() => {
    document.getElementById("btnTop").innerHTML =
      '<ion-icon name="arrow-up-outline"></ion-icon>';
  }, 200);
}
