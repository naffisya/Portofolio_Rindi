function showMessage() {
    alert("Semangat Belajar Web!");
}

var i = 0;
var txt = 'Helloww Rindi, welcome to my website!';
var speed = 150;

function typeWriter() {
    if (i < txt.length) {
        document.getElementById("demo").innerHTML += txt.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}

window.onload = function() {
    typeWriter();
};