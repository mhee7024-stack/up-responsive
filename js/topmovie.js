$(function () {
  var video = document.getElementById('videoBG');
  var showingVideo = null;

  function updateBackground() {
    var wide = $(window).width() > 640;
    $('#content').css('margin-top', $(window).height());

    if (wide !== showingVideo) {
      showingVideo = wide;
      $('#videoBG').toggle(wide);
      $('#imgBG').toggle(!wide);
      if (!wide) video.pause();
    }
    if (wide && !document.hidden && video.paused) {
      var playback = video.play();
      if (playback && playback.catch) playback.catch(function () {});
    }
  }

  $(window).on('resize', updateBackground);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) updateBackground();
  });
  updateBackground();

  $('.down').on('click', function (event) {
    event.preventDefault();
    $('html, body').animate({ scrollTop: $(window).height() }, 1000);
  });
});
