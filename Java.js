const form = document.getElementById("todoForm");
const list = document.getElementById("todoList");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const surname = document.getElementById("surname").value;
  const age = document.getElementById("age").value;
  const phone = document.getElementById("phone").value;
  const dob = document.getElementById("dob").value;

  const li = document.createElement("li");
  li.textContent = `${name} ${surname}, ${age} yosh, Tel: ${phone}, Tug‘ilgan sana: ${dob}`;
  list.appendChild(li);

  form.reset();
});
