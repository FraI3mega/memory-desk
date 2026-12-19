// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;
// 3. when a key is pressed...
document.onkeydown = function (event) {
  // a. ignore keys that aren't arrows
  if (!event.key.includes("Arrow")) return;

  // b. update: change x and y
  switch (event.key) {
    case "ArrowUp":
      y -= 10;
      break;
    case "ArrowDown":
      y += 10;
      break;
    case "ArrowLeft":
      x -= 10;
      break;
    case "ArrowRight":
      x += 10;
      break;
  }

  // c. limit: don't let them leave the desk
  x = Math.max(0, Math.min(x, 700));
  y = Math.max(0, Math.min(y, 500));

  // d. move: put the glass at the new position
  glass.style.left = x - 10 + "px";
  glass.style.top = y - 10 + "px";
  document.querySelectorAll(".object").forEach((object) => {
    if (object.offsetLeft == x && object.offsetTop == y) {
      object.classList.add("big");
    } else {
      object.classList.remove("big");
    }
  });
};
