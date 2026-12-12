function fetchApi() {
  fetch('https://api.ipify.org/?format=json')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.log('Error:', error));
}