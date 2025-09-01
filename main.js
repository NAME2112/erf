function changeLight(color) {

  document.querySelector(".red").style.backgroundColor = "gray";
  document.querySelector(".yellow").style.backgroundColor = "gray";
  document.querySelector(".green").style.backgroundColor = "gray";

  if (color == "red") {
    document.querySelector(".red").style.backgroundColor = "red";
  } else if (color == "yellow") {
    document.querySelector(".yellow").style.backgroundColor = "yellow";
  } else if (color == "green") {
    document.querySelector(".green").style.backgroundColor = "green";
  }
}