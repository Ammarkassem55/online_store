const scriptURL =
  "https://script.google.com/macros/s/AKfycbyi6donJ1dcL4lVv43rhawPGG8D6SFqZ-W8819Sh2ghmqlnqt8HlZiQgo4BE7_oZHNj/exec";
let form = document.getElementById("form_contact");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  fetch(scriptURL, {
    method: "POST",
    body: new FormData(form),
  })
    .then((Response) => {
      setTimeout(() => {
        localStorage.removeItem("cart");
        window.location.reload();
      }, 3000);
    })
    .catch((error) => console.error("error", error.message));
});
