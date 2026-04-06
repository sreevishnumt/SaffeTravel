
function signin(e) {
  e.preventDefault();

  const input = document.getElementById("input").value;

  const password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let validUser;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonPattern = /^\d{10}$/;

  console.log(users)
 
  if (emailPattern.test(input) || phonPattern.test(input)) {
     validUser = users.find(user => 
    (user.email === input || user.phone === input) &&
    user.password === password
    );
  }
//   else if(phonPattern.test(input)){
//      validUser = users.find(user => 
//     users.phone === input && user.password === password
//     );
//   }
  else {
    alert("Enter valid email or Phone Number!");
  }
 
  if (validUser) {
    alert("Login successful!");
    
    
    localStorage.setItem("loggedInUser", JSON.stringify(validUser));

    window.location.href = "index.html";
  } else {
    alert("Invalid email or password!");
  }
}
