// بنحدد مربع البحث وكل كروت المجالات ورسالة عدم وجود نتائج.
const trackSearch = document.getElementById("trackSearch");
const resourceCards = document.querySelectorAll(".resource-card");
const emptyTracks = document.getElementById("emptyTracks");

// كلما المستخدم يكتب حرفاً في البحث، نفلتر الكروت مباشرة.
trackSearch.addEventListener("input", function() {
  const searchValue = trackSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  // نقارن كلمة البحث باسم المجال والكلمات المفتاحية الخاصة به.
  resourceCards.forEach(function(card) {
    const searchableText = card.dataset.search.toLowerCase() + " " +
      card.querySelector("h2").textContent.toLowerCase();
    const matches = searchableText.includes(searchValue);
    card.hidden = !matches;
    if (matches) visibleCount++;
  });

  emptyTracks.hidden = visibleCount !== 0;
});
