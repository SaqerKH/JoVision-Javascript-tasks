function fetchApi() {
  fetch('https://api.ipify.org/?format=json')
  .then(response => response.json())
  .then(data => document.getElementById("button").innerHTML = data.ip)
  .catch(error => console.log('Error:', error));
}