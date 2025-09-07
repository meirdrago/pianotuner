var settings = {
				defaultSongId : 'chopin_son',
				songUrl		  : 'audio/locomotn.mp3',
				soundDiv     : 'music',
				soundIcon : 'images/trumpet.png',
				noSoundIcon : 'images/noSound.png',
				popupWinId : 'popup',
				altPlay : 'נגן',
				altShutdown : 'השתק'
};

var mySound = null;

var music = true;
var songPlaying = null;
var isPopupHover = false;
//music
soundManager.onload = function() {	
	
	mySound = soundManager.createSound({
	    id: settings.defaultSongId,
	    url: settings.songUrl,
	    volume: 100,
	    onfinish:function() {
		  soundManager.play(settings.defaultSongId);
	  		}
	  });
	  mySound.play();
	}

$(document).ready(function(){
	$("#express-box a").bind( "mouseover",
		      function (e) { 
				isPopupHover = false;	
		          showPopup($(this).attr("id") , $(this).attr("href") ,e); 
		        });
	$("#express-box a").bind( "mouseout",
		      function (e) { 
				setTimeout(function(){
					if (!isPopupHover)
						$(".popup:first").remove();
		
					},500);  
		        });
		       
	
	$("#soundCnr").hover(
			function(){
				var text = $(this).attr("src") == settings.noSoundIcon ?
						settings.altShutdown : settings.altPlay;
				$("#music h4").text(text);
			},
			function(){
				$("#music h4").text("");
			}
	);	      
	
	$("#soundCnr").toggle( 
		      function () { 
		          $(this).attr("src", settings.soundIcon);
		          mySound.stop();
		          $("#music h4").text("");
		        }, 
		        function () { 
		          $(this).attr("src", settings.noSoundIcon); 
		          mySound.play();
		          $("#music h4").text("");
		        });
		       
});

function showPopup(src ,href , e){
	
	var _x = e.pageX ? e.pageX : e.clientX;
	var _y = e.pageY ? e.pageY : e.clientY;
	var popup = document.createElement("div");
	popup.setAttribute("class","popup");
	document.body.appendChild(popup);
	var html = 
		'<a href="' + href + '"><img src="' + src + '"/></a>';
	$(".popup").html(html);
	$(".popup").css("left" , _x - 150)
			.css("top" , _y - 150 - 70);
	
	$(".popup").hover( 
		      function () { 
		         isPopupHover = true;
		        },  
		        function () { 
		          setTimeout(function(){
		        	  isPopupHover = false;
		        	  popup.parentNode.removeChild(popup);
		          },200);
		        }); 
	$(".popup").click(function(){
		//TODO
	})
	}
