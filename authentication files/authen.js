import supabase from "./config.js";
import { allFunctions } from "./script.js";

let modals = document.querySelectorAll(".modal");
let loginModal = document.getElementById("LoginM");
let signUpModal = document.getElementById("SignUpM");
let Lcloser = document.getElementById("Lcloser");
let Scloser = document.getElementById("Scloser");


if (modals.length > 0) {
  modals.forEach((modal) => (modal.style.display = "none"));
}

window.showLModal = function () {
  if (loginModal) {
    loginModal.style.display = "flex";
  } else {
    console.error("Login modal element not found.");
  }
};

window.showSModal = function () {
  if (signUpModal) {
    signUpModal.style.display = "flex";
  } else {
    console.error("Sign Up modal element not found.");
  }
};

Lcloser?.addEventListener("click", () => {
  loginModal.style.display = "none";
  window.location.href = "../todo.html";
});

Scloser?.addEventListener("click", () => {
  signUpModal.style.display = "none";
  window.location.href = "../todo.html";
});

console.log(loginModal, signUpModal, Lcloser, Scloser);

let username = document.getElementById("Un");
let Email = document.getElementById("email");
let password = document.getElementById("pw");
let signupBtn = document.getElementById("signup");
let signupForm = document.getElementById("signupForm");
let loginEmail = document.getElementById("loginEmail");
let loginPassword = document.getElementById("loginPassword");
let loginBtn = document.getElementById("loginBtn");
let loginForm = document.getElementById("loginForm");
// console.log(Email,username,password);

//Sign Up functionality
signupForm?.addEventListener("submit", async (e) => {
  console.log("submit click");

  e.preventDefault();
  try {
    const { data, error } = await supabase.auth.signUp({
      email: Email.value,
      password: password.value,
      options: {
        data: {
          username: username.value,
        },
      },
    });
    if (error) {
      alert("Error signing up: " + error.message);
      console.log(error);
    } else {
      console.log(data);
      signupForm.reset();
      showSModal();
    }
  } catch (error) {
    console.log(error);
  }
});

//login functionality

loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: loginEmail.value,
      password: loginPassword.value,
    });
    if (error) {
      console.error(error);
      alert("Error logging in: " + error.message);
      return;
    } else {
      console.log(data);
      showLModal();
      loginForm.reset();
    }
  } catch (er) {
    console.error(er);
  }
});

// Logout functionality

let logoutBtn = document.getElementById('logout');
console.log(logoutBtn);


logoutBtn && logoutBtn.addEventListener("click", async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (!error) {
        window.location.href = "./authentication files/index.html";
      
      } else {
        console.error("Error logging out:", error);
      }
    } catch (er) {
      console.error("Error logging out:", er);
    }
  });



//admin credentials
//   Maliha Faisal
//   ma@gmail.com
//   ma@123

// ma@gmail.com
