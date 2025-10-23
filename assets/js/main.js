$(document).ready(function(){
    $('.reviews').owlCarousel({
        items: 2,
        autoplay: true,
        margin: 30,
        loop: true
    });

    $('.counter').counterUp({
        delay: 100,
        time: 10000
    });

    const scrollTopBtn = $('#scrollTopBtn');

    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            scrollTopBtn.fadeIn();
        } else {
            scrollTopBtn.fadeOut();
        }
    });

    scrollTopBtn.click(function() {
        $('html, body').animate({ scrollTop: 0 }, 500);
        return false;
    });
});