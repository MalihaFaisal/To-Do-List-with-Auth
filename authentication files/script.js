const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

/* Toggle Forms */
loginBtn?.addEventListener('click', () => {
    loginBtn.classList.add("active");
    signupBtn.classList.remove("active");
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
});

signupBtn?.addEventListener('click', () => {
    signupBtn.classList.add("active");
    loginBtn.classList.remove("active");
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
});

let modals = document.querySelectorAll('.modal');
let closeBtns = document.querySelectorAll('.btn');
let loginModal = document.getElementById('LoginM');
let signUpModal = document.getElementById('SignUpM');
let Lcloser = document.getElementById('Lcloser');
let Scloser = document.getElementById('Scloser');


modals.forEach( modal => modal.style.display = 'none')


 export function showLModal() {
    loginModal.style.display = 'block';
}

 export function showSModal() {
    signUpModal.style.display = 'block';
}


function Lclose() {
    loginModal.style.display = 'none';
}

function Sclose() {
    signUpModal.style.display = 'none';
}

export let allFunctions = {Lclose, Sclose, showLModal, showSModal};


// Lcloser.addEventListener('click', () => {
//     loginModal.style.display = 'none';
// })

// Scloser.addEventListener('click', () => {
//     signUpModal.style.display = 'none';
// })
