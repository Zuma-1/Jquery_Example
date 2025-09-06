/// <reference types="../@types/jquery" />



/*
hide()
show()
toggle()
slideUp()
slideDown()
slideToggle()
fadeIn()
fadeOut()
fadeToggle()
fadeTo()
animate({},timer)
*/



$("h2").slideDown(2000,function(){
jQuery(".inner1").show(2000,function(){
jQuery(".inner2").slideDown(2000,function(){
jQuery(".inner3").fadeIn(2000)
})
})
})




