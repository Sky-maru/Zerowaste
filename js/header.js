$(document).ready(function () {
    
    // Search 버튼 클릭시 검색창 오픈
    $(".h_rs_search>img").on("click", function () {
        $(".h_search_input").toggleClass('h_show')
    })

    // 메뉴버튼 클릭하여 사이드 메뉴창 토글
    $(".h_menu_logo").on("click", function(){
        $(".h_menu_wrap").css('left','0');
        $(".h_menu_bg").fadeIn(500);
    })
    $(".h_s_menu_esc, .h_menu_bg").on("click", function(){
        $(".h_menu_wrap").css('left','-360px');
        $(".h_menu_bg").fadeOut(500);
    })

    // 사이드 메뉴창의 메뉴 클릭시 서브 메뉴 토글
    $(".h_s_menu_wrap>li").on("click", function(){
        $(this).siblings().children("ul").slideUp(500);
        $(this).children("ul").slideDown(500);
    })

    // 헤더 배경 투명색으로
    const headerTop = $("header").offset().top; // 보통 0

    $(window).scroll(function () {
        let scrollTop = $(document).scrollTop();

        if (scrollTop < 200) {
            $("header").css({ backgroundColor: "#fff" });
            $(".h_logo").css({ maxWidth: "300px" });
        } else {
            $("header").css({ backgroundColor: "transparent" });
            $(".h_logo").css({ maxWidth: "200px" });
        }
    });
})