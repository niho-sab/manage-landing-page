// input errors
function validation(){
    var val = document.getElementById("footer-email").value;
    document.getElementById("email-error").innerHTML = "";

    if(val == ""){
        document.getElementById("email-error").innerHTML = "**please enter your email";
        return false;
    }

     if (val.indexOf("@") <= 0) {
        document.getElementById("email-error").innerHTML = "**invalid email";
        return false;
      }
}

// mobile menu toggle
const menuBtn = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

menuBtn.addEventListener('click', (e) => {
  e.stopPropagation(); // جلوی بسته شدن فوری وقتی روی دکمه می‌زنیم
  menuBtn.classList.toggle('active');
  mobileNav.classList.toggle('active');
});


document.addEventListener('click', (e) => {
  if (
    mobileNav.classList.contains('active') &&
    !mobileNav.contains(e.target) && 
    !menuBtn.contains(e.target)
  ) {
    mobileNav.classList.remove('active');
    menuBtn.classList.remove('active');
  }
});
