$('.btn').click(function() {
    $('.mydiv')
    .animate({width : '300px'})
    .css({backgroundColor : 'green'})
    .slideUp()
    .delay(2000)
    .slideDown();
});