function showWelcome() {
    alert("مرحبًا بك في صفحتي عن الذكاء الاصطناعي التوليدي ودوره في مساعدة مطوري الويب المبتدئين");
}

function changeColor() {
    var page = document.getElementById("page");
    if (page.style.backgroundColor == "rgb(255, 248, 220)") {
        page.style.backgroundColor = "#eef3f8";
    } else {
        page.style.backgroundColor = "#fff8dc";
    }
}

function toggleSection() {
    var sec = document.getElementById("challenges");
    if (sec.style.display == "none") {
        sec.style.display = "block";
    } else {
        sec.style.display = "none";
    }
}
