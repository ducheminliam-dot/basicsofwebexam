const urlParams = new URLSearchParams(window.location.search);
const selectedBoat = urlParams.get('boat');

const boatSelect = document.querySelector('#boat');

if (selectedBoat) {
    boatSelect.value = selectedBoat;
}