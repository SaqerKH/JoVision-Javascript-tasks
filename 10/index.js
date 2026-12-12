function submitForm() {
  const person = {
    name: document.getElementById("name").value,
    age: document.getElementById("age").value,
    timestamp: new Date().toLocaleString()
  };

  console.log(person);

  const { name, age, timestamp } = person;

  document.getElementById("popupName").textContent = name;
  document.getElementById("popupAge").textContent = age;
  document.getElementById("popupTime").textContent = timestamp;

  document.getElementById("overlay").classList.add("show");
}

function closePopup(event) {
  if (event && event.target.id !== "overlay") {
    return;
  }
  document.getElementById("overlay").classList.remove("show");
}