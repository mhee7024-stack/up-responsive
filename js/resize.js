$(document).ready(function(){
        
     var screenSize = $(window).width();
 
    function screenW(){     
     if(screenSize>1024){
         $('.img1').attr('src','images/Carl_Fredricksen.jpg');
         $('.img2').attr('src','images/Russell.jpg');
         $('.view1').attr('src','images/movie2.jpg');
         $('.view2').attr('src','images/movie3.jpg');
         $('.view3').attr('src','images/movie4.jpg');
         $('.view4').attr('src','images/movie5.jpg');
         $('.sub1Img').attr('src','images/sub_movie1.jpg');
     }else{
         $('.img1').attr('src','images/Carl_Fredricksen_1024.jpg');
         $('.img2').attr('src','images/Russell_1024.jpg');
         $('.view1').attr('src','images/movie2_1024.jpg');
         $('.view2').attr('src','images/movie3_1024.jpg');
         $('.view3').attr('src','images/movie4_1024.jpg');
         $('.view4').attr('src','images/movie5_1024.jpg');
         $('.sub1Img').attr('src','images/movie1.jpg');
     }
    }
     
    screenW();  //함수호출    
        
    $(window).resize(function(){ 
      screenSize = $(window).width(); 
        
      screenW();//함수호출
    });     

});