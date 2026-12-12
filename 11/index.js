function fetchApi(myName) {
  return fetch(`https://api.agify.io/?name=${myName}`)
  .then(response => response.json())

}

function submitForm() {

    const name = document.getElementById("name").value;
    const timestamp = new Date().toLocaleString()
  
  fetchApi(name).then(data =>
  {

  const { name, age } = data;

  document.getElementById("popupName").textContent = name;
  document.getElementById("popupAge").textContent = age;
  document.getElementById("popupTime").textContent = timestamp;

  document.getElementById("overlay").classList.add("show");
  }
  );

  
}

function closePopup(event) {
  if (event && event.target.id !== "overlay") {
    return;
  }
  document.getElementById("overlay").classList.remove("show");
}