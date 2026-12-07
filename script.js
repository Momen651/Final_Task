// رسالة الترحيب
function sayHello() {
  document.getElementById("welcome").innerHTML = "أهلاً بك! نتمنى لك قراءة ممتعة ومفيدة.";
}

// تغيير لون الخلفية والرجوع للون الأصلي
var changed = false;

function changeColor() {
  if (changed == false) {
    document.body.style.backgroundColor = "#cfded3";
    changed = true;
  } else {
    document.body.style.backgroundColor = "#f3f5f2";
    changed = false;
  }
}
