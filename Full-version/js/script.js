// الدالة دي مسؤولة عن فتح وإغلاق القائمة الجانبية.
// بنضيف أو بنشيل كلاس open من القائمة والطبقة الشفافة اللي وراها.
function toggleMenu() {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("overlay").classList.toggle("open");
}
