function greet(name) {
  return "Hello, " + name + "!";
}

if (typeof document !== "undefined") {
  const message = document.getElementById("message");
  if (message) {
    message.textContent = greet("UCP students");
  }
}

if (typeof module !== "undefined") {
  module.exports = { greet };
}
