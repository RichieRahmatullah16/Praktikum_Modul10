$("#judul").css("color", "red");
$("#judul").text("Hello World");
$("#btn").click(function() {
    alert("Button Clicked");
    $("#judul").text("Judul Berubah Karena Klik");
    $("#judul").css("color", "blue");
});