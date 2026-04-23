const btn = document.querySelector(".btn");
const icon = document.querySelector(".icon");
const root = document.querySelector(".root");
const title = document.querySelector(".title");

btn.addEventListener("click", function () {
  document.body.classList.toggle("lo");
  root.classList.toggle("kok");
  title.classList.toggle("lp");
  icon.classList.toggle("lp");

  if (icon.classList.contains("fa-moon")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});
