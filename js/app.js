function toast(message) {
  alert(message);
}

function fakeSubmit(msg) {
  toast(msg);
}

function animateProgress(id, value) {
  let bar = document.getElementById(id);
  bar.style.width = value + "%";
}
