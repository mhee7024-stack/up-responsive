/* 헤더 스크롤 처리 */
    $(document).ready(function () {
        
        
   
     
    
         //스크롤의 좌표가 변하면.. 스크롤 이벤트
        $(window).on('scroll',function(){
            var scroll = $(window).scrollTop();
              var winSize= $(window).width();
            //스크롤top의 좌표를 담는다

            //$('.text').text(scroll);
            //스크롤 좌표의 값을 찍는다.
         if(winSize>640){    
            if(scroll>980){ 
                $('#headerArea').css('background', 'rgba(255,255,255,1)');
                $('#headerArea').css('box-shadow', '1px 1px 3px rgba(0,0,0,.1)');
                $('.mainMenu li a').css('color', '#2ea2f4');
                $('.logo a').css('background', 'url(images/mobile_logo.png) no-repeat');
                
            }else{
                $('#headerArea').css('background', 'none');
                $('#headerArea').css('box-shadow', 'none');
                $('.mainMenu li a').css('color', '#fff');
                $('.logo a').css('background', 'url(images/logo.png) no-repeat').css('background-size', '111px 42px');
            }
         } 

        });
         
       $(window).on('resize',function(){
               var winSize= $(window).width();
            //스크롤top의 좌표를 담는다

            //$('.text').text(scroll);
            //스크롤 좌표의 값을 찍는다.
         if(winSize>640){      
               $('.mainMenu li a').css('color', '#fff');
             $('#headerArea').css('background', 'none'); 
               $('.logo a').css('background', 'url(images/logo.png) no-repeat').css('background-size', '111px 42px');
           
         }else{
             $('.mainMenu li a').css('color', '#666');
             $('#headerArea').css('background', 'rgba(255,255,255,1)'); 
              $('.logo a').css('background', 'url(images/mobile_logo.png) no-repeat');
         }
           
       });

    });



