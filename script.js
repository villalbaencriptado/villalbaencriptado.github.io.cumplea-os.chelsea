const sections = [
  {
    title: "Ya ni me acuerdo hace cuanto nos conocemos",
    text: "Llegaste a mi vida hace mas años de los que puedo recordar, y todavía no me puedo deshacer de vos.\n Por ahora me voy a conformar con seguir molestándote con los waffles con leche condensada.",
    image: "images/1.png",
  },
  {
    title: "¿Te acordás cuando...?",
    text: "En una época hacíamos llamada todos los días, también hablar.\n Una de esas veces me aproveché de tu inocencia.\n\n (Es una nebulosa que parece una rosa)",
    image: "images/2.png",
  },
  {
    title: "No podemos dejar de ser amigos",
    text: "Vos sabés demasiado de mí, yo sé demasiado de vos... lo que menos nos conviene es dejar esta amistad. Si... recuerdo todo, Chelsea.",
    image: "images/3.png",
  },
  {
    title: "Ojalá pudiera...",
    text: "Tus waffles se ven muy ricos, ojalá pudiera probarlos algún día.\n\n Y también a la cocinera.",
    image: "images/4.jpeg",
  },
];

const cascade = document.getElementById("cascade");

sections.forEach((section, index) => {
  const isReversed = index % 2 !== 0;

  const block = document.createElement("article");
  block.className = `block${isReversed ? " block--reversed" : ""}`;

  block.innerHTML = `
    <figure class="block__image">
      <img src="${section.image}" alt="${section.title}" loading="lazy" />
    </figure>
    <div class="block__text">
      <h2>${section.title}</h2>
      <p>${section.text.replace(/\n/g, "<br>")}</p>
    </div>
  `;

  cascade.appendChild(block);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".block, .final").forEach((el) => {
  observer.observe(el);
});
