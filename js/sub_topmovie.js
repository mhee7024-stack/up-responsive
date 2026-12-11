$(document).ready(function() {
  	var screenSize = $(window).width();//스크린의 너비
    var screenHeight = $(window).height();//스크린의 높이   
		$("#content").css('margin-top',screenHeight);
		   //본문의 상단 여백을 실제 스크린의 화면 높이로 설정		
		$('.down').click(function(e){
            e.preventDefault();
			  screenHeight = $(window).height();
			  $('html,body').animate({'scrollTop':screenHeight}, 1000);
		});		  
		
  });