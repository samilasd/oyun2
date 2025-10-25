let dark = document.querySelector(".dark")
let change = document.querySelector(".change")
let list = document.querySelector(".list")
let p = document.querySelector(".hello1")
list.addEventListener("click",function() {
    document.querySelector(".ul1").style.list-style-type; "none"
});

dark.addEventListener("click", function() {
  document.body.classList.toggle("qara-mod");
});

change.addEventListener("click", function() {
  p.classList.toggle("hello");
});