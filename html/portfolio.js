var main = document.getElementById("menu");
var list = document.getElementById("menu_list");
var boxes = document.querySelectorAll(".box_arrow");
main.addEventListener("click" , (e) => {
    list.style.display = (list.style.display === 'flex') ? 'none' : 'flex';
})
boxes.forEach(box => {
    let listDiv = box.querySelector(".list");
    let arrowdiv = box.querySelector(".arrow_head");
    let word = box.querySelector(".list h3");
    box.addEventListener("mouseover", () => {
        listDiv.style.
        listDiv.style.height = "70px"
        arrowdiv.style.height = "60px";
        listDiv.style.width = "160px"
        arrowdiv.style.width = "60px";
        arrowdiv.style.left = "135px";
        word.style.fontSize = "22px";
    });
    box.addEventListener("mouseout", () => {
        listDiv.style.backgroundColor = "rgb(88, 207, 228)";
        arrowdiv.style.backgroundColor = "rgb(88, 207, 228)";
        listDiv.style.height = "60px"
        arrowdiv.style.height = "50px";
        listDiv.style.width = "140px"
        arrowdiv.style.width = "50px";
        arrowdiv.style.left = "120px";
        word.style.fontSize = "18px";
    });
});