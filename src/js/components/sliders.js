import { Swiper } from "swiper";

new Swiper(".benefits__slider", {
  slidesPerView: "auto",
  spaceBetween: 30,
});

new Swiper(".works__items", {
  slidesPerView: 3,
  spaceBetween: 40,

  breakpoints: {
    320: {
      slidesPerView: 1.1,
      spaceBetween: 20,
    },
    577: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
  },
});
