var swiper = new Swiper(".sec1_main_slide", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  autoplay: true
});

var swiper = new Swiper(".sec2_best_prod", {
  slidesPerView: 1.5,  // 기본값: 1280 이하 일 때 2
  spaceBetween: 0,
  loop: true,
  autoplay: {
    delay: 3000, // 3초마다 자동 슬라이드
    disableOnInteraction: false,
  },
  breakpoints: {
    721: {
      slidesPerView: 2
    },
    1281: {          // 1281px 이상일 때
      slidesPerView: 3,
    }
  }
});

$(document).ready(function () {

  // sec3의 About Main에다가 Bg 비/활성화
  $(".sec3_about_main").on("mouseenter", function () {
    $(".sec3_about_main_bg").fadeIn(300)
  })
  $(".sec3_about_main").on("mouseleave", function () {
    $(".sec3_about_main_bg").fadeOut(300)
  })

  // sec3의 About 3에다가 Bg 비/활성화
  $(".sec3_about_3>div").on("mouseenter", function () {
    $(this).find(".sec3_about_bg").fadeIn(300)
  })
  $(".sec3_about_3>div").on("mouseleave", function () {
    $(this).find(".sec3_about_bg").fadeOut(300)
  })
})