function greet(name) {
  return "Hello, " + name + "!";
}

if (typeof document !== "undefined") {
  const message = document.getElementById("message");
  if (message) {
    message.textContent = greet("UCP students");
  }

  const environment = typeof APP_ENV === "undefined" ? "development" : APP_ENV;
  const version = typeof APP_VERSION === "undefined" ? "my PC" : APP_VERSION;
  const environmentMessage = document.getElementById("env");
  if (environmentMessage) {
    environmentMessage.textContent = `Environment: ${environment} | Version: ${version}`;
  }
}

if (typeof module !== "undefined") {
  module.exports = { greet };
}
