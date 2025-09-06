document.addEventListener("DOMContentLoaded", () => {
  const stories = document.querySelectorAll(".story");
  const buttons = document.querySelectorAll(".story-links button");
  let current = 0;

  const showStory = (index) => {
    stories.forEach((story, i) => {
      story.classList.remove("active");
      if (i === index) story.classList.add("active");
    });
    current = index;
  };

  // أزرار الاختيار من الصفحة الرئيسية
  buttons.forEach((btn, i) => {
    btn.addEventListener("click", () => showStory(i));
  });

  // أزرار التالي
  document.querySelectorAll(".next").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (current < stories.length - 1) showStory(current + 1);
    });
  });

  // أزرار السابق
  document.querySelectorAll(".prev").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (current > 0) showStory(current - 1);
    });
  });

  // عرض القصة الأولى عند تحميل الصفحة
  showStory(0);
});