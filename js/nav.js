  $(document).ready(function() {
   $(".menuOpen").toggle(function() {
	 $(".mainMenu").slideDown('slow');
   }, function() {
	 $(".mainMenu").slideUp('fast');
   });
   
   
    var current=0;// 1=>메뉴열려 0=>메뉴닫혀
   $(window).resize(function(){ 
      var screenSize = $(window).width(); 
      if( screenSize > 640){
        $(".mainMenu").show();
		 current=1;
      }
      if(current==1 && screenSize < 640){
        $(".mainMenu").hide();
         current=0;
      }
    }); 
    
  });