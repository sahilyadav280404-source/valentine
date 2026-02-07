function showMessage() {
  const message = document.getElementById("message").value.trim();

  if (!message) {
    alert("Please type something sweet ❤️");
    return;
  }

  // Encode message for URL
  const encodedMsg = encodeURIComponent(message);

  // Create shareable link
  const link = `${window.location.origin}${window.location.pathname}?msg=${encodedMsg}`;

  // Show message
  document.getElementById("result").innerHTML = `💖 ${message} 💖`;

  // Show share link
  document.getElementById("shareLink").innerHTML =
    `Share this link:<br><a href="${link}" target="_blank">${link}</a>`;
}

// Read message from URL when page loads
window.onload = function () {
  const params = new URLSearchParams(window.location.search);
  const msg = params.get("msg");

  if (msg) {
    document.getElementById("result").innerHTML = `💖 ${msg} 💖`;
  }
};
