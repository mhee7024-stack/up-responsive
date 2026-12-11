$(document).ready(function() {
  	var screenSize = $(window).width();//스크린의 너비
		var screenHeight = $(window).height();//스크린의 높이
  	var current=false;//false=>영상이 안보인다 /true=> 영상이 보인다
    
		$("#content").css('margin-top',screenHeight);
		   //본문의 상단 여백을 실제 스크린의 화면 높이로 설정
  	if( screenSize > 640){//테블릿 이상 해상도=>배경(비디오)
        $("#videoBG").show();
        $("#imgBG").hide();
      }
    if(screenSize <= 640){//소형 테블릿 이하 해상도 => 배경(이미지)
        $("#videoBG").hide();
        $("#videoBG").attr('src','');
        //비디오의 경로에 null값을 처리(로딩 하지 않게0)
        $("#imgBG").show();
      }
  	
   $(window).resize(function(){    //웹브라우저 크기 조절시 반응하는 이벤트 메소드()
      screenSize = $(window).width(); 
      screenHeight = $(window).height();
		  
       $("#content").css('margin-top',screenHeight)
      
      if( screenSize > 640 && current==false){
      	//스크린의 사이즈가 테블릿이상이고
        //현재 영상이 보여지지 않을때
          
        $("#videoBG").show();
        $("#videoBG").attr('src','images/up.mp4');
        $("#imgBG").hide();
        current=true; 
      }
      if(screenSize <= 640){
        $("#videoBG").hide();
        $("#videoBG").attr('src','');
        $("#imgBG").show();
        current=false;
      }
    }); 
		
		
		$('.down').click(function(e){
            e.preventDefault();
			  screenHeight = $(window).height();
			  $('html,body').animate({'scrollTop':screenHeight}, 1000);
		});
		  
		
  });