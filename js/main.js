$(document).ready(function () {

  // Lang
  $('.lang-current').click(function(){
    $('.lang-box').animate({
      width: "toggle"
    });
  });

  $(document).click(function(event) {
    if ($(event.target).closest('.lang-current').length 
      || $(event.target).closest('.lang-box').length ) return;
      $('.lang-box').fadeOut();
      event.stopPropagation();
  });

  // Scroll spee
  $('.nav').on('click','a', function (event) {
    event.preventDefault();
    var id  = $(this).attr('href'),
      top = $(id).offset().top;
      $('body,html').animate({scrollTop: top}, 800);
  });

  // Show menu mobail
  $('.navbar-toggle').click(function () {
    $(this).toggleClass('active');
    $('.nav').slideToggle( "slow", function() {});
  });

  // Header add class
  $(window).scroll(function() { 
    var top = $(document).scrollTop();
    if (top > 0) {
      $('.header').addClass('scroll-page');
    }
    else {
      $('.header').removeClass('scroll-page');
    }
  });

  // Modal video
  $('.btn-modal-video').click(function() {
    var dataYoutube = $(this).attr('data-youtube');
    $('.modal-video').fadeIn();
    $('body').addClass('overflow-y');
    $('.modal-video .video-js').html('<iframe src="https://www.youtube.com/embed/'+ dataYoutube +'?autoplay=1" frameborder="0" allowfullscreen></iframe>')
  });

  $('.close').click(function() {
    $('.modal').fadeOut();
    $('body').removeClass('overflow-y');
    $('.modal-video .video-js').html("");
  });

  $('.opena-modal-query').click(function() {
    $('.modal-query').fadeIn();
    $('body').addClass('overflow-y')
  });

  // Hidden nav
  $(document).click(function(event) {
    if ($(event.target).closest('.btn-modal-video').length 
      || $(event.target).closest('.opena-modal-query').length
      || $(event.target).closest('.modal-box').length ) return;
      $('.modal').fadeOut();
      $('body').removeClass('overflow-y');
      $('.modal-video .video-js').html("");
      event.stopPropagation();
  });

});