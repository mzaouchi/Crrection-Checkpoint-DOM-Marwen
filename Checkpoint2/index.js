var box = document.querySelector('#box')

var button = document.querySelector('button')

function getRandomColor(){
  var mat = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"]
  var str = '#'


  for (var i = 0; i < 6; i++) {
    str = str + mat[Math.floor(Math.random() * mat.length)]
  }

  return str
}

button.addEventListener('click',function(){
    box.style.backgroundColor = getRandomColor()
})