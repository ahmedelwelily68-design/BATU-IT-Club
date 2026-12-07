// بنجيب أزرار التصنيف وكروت الفعاليات ورسالة عدم وجود نتائج.
const filterButtons = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");
const emptyEvents = document.getElementById("emptyEvents");

// لما المستخدم يضغط على تصنيف، بنعرض الفعاليات التابعة له فقط.
filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    filterButtons.forEach(function(item) {
      item.classList.remove("active");
    });
    button.classList.add("active");

    // نقرأ التصنيف المختار من data-filter.
    const selectedCategory = button.dataset.filter;
    let visibleCount = 0;

    // نمر على كل كارت ونحدد هل يطابق التصنيف أم لا.
    eventCards.forEach(function(card) {
      const matches = selectedCategory === "all" ||
        card.dataset.category === selectedCategory;
      card.hidden = !matches;
      if (matches) visibleCount++;
    });

    emptyEvents.hidden = visibleCount !== 0;
  });
});
