const swiper = new Swiper(".mySwiper", {
      slidesPerView: 1,
      loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    effect:"fade",
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
});
const swiper_2 = new Swiper(".mySwiper_2", {
      slidesPerView: 3,
   breakpoints: {
   1024: {
      slidesPerView: 3,
    },
    580: {
      slidesPerView: 2,
    },
    100: {
      slidesPerView: 1,
    },
  },

      loop: true,
   
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

});

const swiper_3 = new Swiper(".mySwiper_3", {
      slidesPerView: 1,
      loop: true,
      
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

});

function Open(){
    menu_burger = document.querySelector('.menu-burger-wrapper')
    mobile_menu = document.querySelector('.menu_links__list')
    mobile_links = document.querySelector('.menu_links_burger')
    menu_burger.classList.toggle('active')
    mobile_menu.classList.toggle('active')
    mobile_links.classList.toggle('active')

}

