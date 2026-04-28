function login() {
  const emp = document.getElementById("employeeNumber").value;
  const password = document.getElementById("password").value;

  if (!emp || !password) {
    alert("Please fill in all fields");
    return;
  }

  // Convert employee number to Firebase email format
  const email = emp + "@hhn.com";

  console.log("Logging in with:", email);

  alert("Login simulated for: " + email);

  // later: Firebase login here
  // signInWithEmailAndPassword(auth, email, password)
}