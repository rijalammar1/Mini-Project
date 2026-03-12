const links = document.querySelectorAll(".nav-link");
links.forEach((link) => {
  link.addEventListener("click", function () {
    links.forEach((l) => {
      l.classList.remove(
        "font-semibold",
        "text-teal-700",
        "underline",
        "decoration-teal-700",
        "decoration-2",
        "underline-offset-4",
      );
      l.classList.add("transition-colors", "hover:text-teal-700");
    });
    this.classList.add(
      "font-semibold",
      "text-teal-700",
      "underline",
      "decoration-teal-700",
      "decoration-2",
      "underline-offset-4",
    );
    this.classList.remove("transition-colors");
  });
});
