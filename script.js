
const openNav = document.querySelector('.hamburger');
const closeNav = document.querySelector('.close');
const links = document.querySelector('.links');
const linksList = document.querySelector('.links ul');

openNav.addEventListener('click', () => {
  links.style.display = 'flex';
  document.body.classList.add('no-scroll');
});

closeNav.addEventListener('click', () => {
  links.style.display = 'none';
  document.body.classList.remove('no-scroll');
  linksList.style.animation = 'sideRight 0.5s linear 0.2s forwards;'
});


// TESTIMONIAL SCROLL

const testimonials = document.querySelectorAll('.testimonial');
const prevKey = document.querySelector('.left');
const nextKey = document.querySelector('.right');
let index = 0;

const slideShow = setInterval(() => {
  testimonials.forEach(t => t.style.display = "none");
  index++;
  if (index >= testimonials.length) index = 0;
  testimonials[index].style.display = "block";
}, 3500);

prevKey.style.opacity = "0.5";

nextKey.addEventListener('click', () => {
  clearInterval(slideShow)
  testimonials.forEach(t => {t.style.display = "none"});
  index++;
  if (index >= testimonials.length - 1) { 
    index = testimonials.length - 1; 
    nextKey.style.opacity = "0.5";
    testimonials[index].style.display = "block";
  }
  testimonials[index].style.display = "block";
  prevKey.style.opacity = "1";
});

prevKey.addEventListener('click', () => {
  testimonials.forEach(t => {t.style.display = "none"});
  index--;
  if (index <= 0) {
    index = 0
    prevKey.style.opacity = "0.5"; 
  }
  testimonials[index].style.display = "block";
  nextKey.style.opacity = "1";
});

const one = document.querySelectorAll('.one');
const two = document.querySelectorAll('.two');
const One = document.querySelector('.One');
const Two = document.querySelector('.Two');
const three = document.querySelector('.three');
const four = document.querySelector('.four');
const five = document.querySelector('.five');
const six = document.querySelector('.six');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show"); // trigger animation
      // observer.unobserve(entry.target);   // optional: stop observing after animation
    }
  });
}, {
  threshold: 0.1 // triggers when 20% of element is visible
});

one.forEach(o => observer.observe(o));
two.forEach(t => observer.observe(t));
observer.observe(One);
observer.observe(Two)
observer.observe(three);
observer.observe(four);
observer.observe(five);
observer.observe(six);





