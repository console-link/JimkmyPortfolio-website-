const navMenu = document.getElementById('nav_menu'),
navToggle=document.getElementById('nav_toggle'),
navClose=document.getElementById('nav_close')

if(navToggle){
  navToggle.addEventListener('click',()=>{
    navMenu.classList.add('show-menu')
  })
}

if(navClose){
  navClose.addEventListener('click',()=>{
    navMenu.classList.remove('show-menu')
  })
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav_link')

function linkAction(){
    const navMenu = document.getElementById('nav_menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/* SKILLS Tabs*/

const skillsContent = document.getElementsByClassName('skills__content'),
      skillsHeader = document.querySelectorAll('.skills__header')

function toggleSkills() {
  let itemClass =this.parentNode.className
  for (let i = 0; i < skillsContent.length; i++) {
    skillsContent[i].className = 'skills__content skills__close'
  }
  if (itemClass === 'skills__content skills__close') {
    this.parentNode.className ='skills__content skills__open'
  }
}

skillsHeader.forEach((el) => {
el.addEventListener('click', toggleSkills)
});

/* Qualification tabs*/
const tabs =document.querySelectorAll('[data-target]'),
      tabContents = document.querySelectorAll('[data-content]')
tabs.forEach(tab => {
  tab.addEventListener('click', () =>{
    const target = document.querySelector(tab.dataset.target)

    tabContents.forEach(tabContent => {
      tabContent.classList.remove('qualification__active')
    })
    target.classList.add('qualification__active')
  tabs.forEach(tab => {
    tab.classList.remove('qualification__active')
  })
  tab.classList.add('qualification__active')
  })
})

/* Expand work experience details */
const experienceToggles = document.querySelectorAll('.experience-card__toggle')
experienceToggles.forEach(toggle => {
  toggle.addEventListener('click', () => {
    const details = document.getElementById(toggle.getAttribute('aria-controls'))
    if (!details) return

    const expanded = toggle.getAttribute('aria-expanded') === 'true'
    details.hidden = expanded
    toggle.setAttribute('aria-expanded', String(!expanded))
    toggle.firstChild.textContent = expanded ? 'View More ' : 'View Less '
    toggle.querySelector('i').classList.toggle('uil-arrow-right', expanded)
    toggle.querySelector('i').classList.toggle('uil-arrow-up', !expanded)
  })
})


/* Qualification tabs*/
/* swiper slides portfolio*/
let swiper = new Swiper(".portfolio__container", {
       cssMode: true,
       loop: false,

       navigation: {
         nextEl: ".swiper-button-next",
         prevEl: ".swiper-button-prev",
       },
       pagination: {
         el: ".swiper-pagination",
         clickable :true,
       },

     });

/* swiper slides portfolio*/


/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 50;
        const sectionId = current.getAttribute('id')
        const activeLink = sectionId ? document.querySelector('.nav_menu a[href*=' + sectionId + ']') : null

        if (!activeLink) return

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            activeLink.classList.add('active-link')
        }else{
            activeLink.classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)



/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader(){
    const nav = document.getElementById('header')
    if (!nav) return
    // When the scroll is greater than 200 viewport height, add the scroll-header class to the header tag
    if(this.scrollY >= 80) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

function scrollUp(){
    const scrollUp = document.getElementById('scroll-up');
    if (!scrollUp) return
    // When the scroll is higher than 560 viewport height, add the show-scroll class to the a tag with the scroll-top class
    if(this.scrollY >= 560) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*==================== dark light theme====================*/
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'uil-sun'
const lightIcon = 'uil-moon'

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'uil-sun' : 'uil-moon'

// We validate if the user previously chose a topic
if (themeButton && selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList.remove(iconTheme, lightIcon)
  themeButton.classList.add(selectedTheme === 'dark' ? iconTheme : lightIcon)
}

// Activate / deactivate the theme manually with the button
if (themeButton) themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)
    themeButton.classList.remove(iconTheme, lightIcon)
    themeButton.classList.add(document.body.classList.contains(darkTheme) ? iconTheme : lightIcon)
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})

/*==================== BLOG CATEGORY FILTERING ====================*/
const categoryButtons = document.querySelectorAll('.blog__category-btn')
const blogPosts = document.querySelectorAll('[data-category]')

function filterBlogPosts() {
    const selectedCategory = this.dataset.category
    
    // Update active button
    categoryButtons.forEach(btn => btn.classList.remove('blog__category-active'))
    this.classList.add('blog__category-active')
    
    // Filter posts
    blogPosts.forEach(post => {
        if (selectedCategory === 'all' || post.dataset.category === selectedCategory) {
            post.classList.remove('hidden')
        } else {
            post.classList.add('hidden')
        }
    })
}

categoryButtons.forEach(btn => {
    btn.addEventListener('click', filterBlogPosts)
})
