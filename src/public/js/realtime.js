const socket = io();

socket.on("servicesUpdated", async () => {
  const response = await fetch(window.location.href);
  const html = await response.text();
  const page = new DOMParser().parseFromString(html, "text/html");

  document.querySelector("#services-container").innerHTML =
    page.querySelector("#services-container").innerHTML;
});