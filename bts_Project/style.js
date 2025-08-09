// chọn phần tử
const dome = document.querySelectorAll(".nav-item a");
dome.forEach((item) => {
  item.addEventListener("click", function () {
    Elementremove();
    item.classList.add("active");
  });
});

function Elementremove() {
  for (let i of dome) {
    i.classList.remove("active");
  }
}

// ngăn chặn hành vi của 1 phần tử
const form = document.querySelectorAll("form");
form.forEach(function (icon) {
  icon.addEventListener("click", function (e) {
    e.preventDefault();
  });
});

// btn
const btn = document.querySelectorAll(".btn");
btn.forEach((item) => {
  item.addEventListener("click", function (e) {
    // lấy tọa độ của btn so vs vp
    // target.getBoundingClientRect() trả tọa độ của
    // phần tử so với vp
    const butonRect = e.target.getBoundingClientRect();

    // lấy tọa độ click chuột so vs viewport
    // e.clientX trả về tọa độ click theo x
    // e.clientY trả về tọa độ click theo y
    const x = e.clientX;
    const Y = e.clientY;

    // tính toán tọa độ cilck chuột trên bottom
    const topY = Y - butonRect.top;
    const leftX = x - butonRect.left;
    // tạo phần tử và thêm
    const span = document.createElement("span");
    span.classList.add("circle");
    // circle
    span.style.top = topY + "px";
    span.style.left = leftX + "px";
    this.appendChild(span);
    setTimeout(() => span.remove(), 500);
  });
});
