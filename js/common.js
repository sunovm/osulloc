// head_event close버튼
const headEvent = document.getElementById("head_event");
const closeBtn = headEvent.querySelector(".xi-close-thin");
const header = document.getElementById("header");
const searchLayer = document.querySelector(".search_layer");

closeBtn.addEventListener("click", () => {
  headEvent.style.display = "none";
  header.style.top = 0;
  searchLayer.style.top = "70px";
});

// header bg color
let isHeaderHovered = false; // 헤더 호버 상태 추적

// scroll
window.addEventListener("scroll", () => {
  // 헤더에 호버 중이면 스크롤 이벤트 무시
  if (isHeaderHovered) return;

  if (window.scrollY > 0) {
    header.classList.add("on");
  } else {
    header.classList.remove("on");
  }
});

// hover - 더 강력한 우선순위
header.addEventListener("mouseenter", () => {
  isHeaderHovered = true;
  header.classList.add("on");
});

header.addEventListener("mouseleave", () => {
  isHeaderHovered = false;
  // 마우스가 벗어났을 때 현재 스크롤 위치에 따라 상태 결정
  if (window.scrollY > 0) {
    header.classList.add("on");
  } else {
    header.classList.remove("on");
  }
});

// gnb subList
document.querySelectorAll(".gnb .list > li").forEach((li) => {
  const sub = li.querySelector(".list_sub");
  const dim = document.querySelector(".dim");
  if (!sub) return; // list_sub가 없으면 패스

  // 마우스 올라갔을 때
  li.addEventListener("mouseenter", () => {
    sub.style.display = "flex";
    dim.classList.add("on");
  });

  // 마우스 벗어났을 때
  li.addEventListener("mouseleave", () => {
    sub.style.display = "none";
    if (!searchLayer.classList.contains("open")) {
      dim.classList.remove("on");
    }
  });
});

// search open
const util = document.querySelector(".util");
const searchBtn = util.querySelector(".search_open");
const dim = document.querySelector(".dim");

searchBtn.addEventListener("click", () => {
  searchLayer.classList.add("open");
  dim.classList.add("on");
  header.classList.add("opened");
});

// search close
const searchClose = document.querySelector(".search_close");
searchClose.addEventListener("click", () => {
  searchLayer.classList.remove("open");
  dim.classList.remove("on");
  header.classList.remove("opened");
});

// recent_chart delete_chart 클릭시 해당 li 삭제
document
  .querySelectorAll(".recent_chart .delete_chart")
  .forEach((deleteBtn) => {
    deleteBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const li = deleteBtn.closest("li");
      if (li) {
        li.remove();
      }
    });
  });

// recent_chart delete_keyword 클릭시 모든 li 삭제
document
  .querySelector(".recent_keyword .delete_keyword")
  .addEventListener("click", (e) => {
    e.preventDefault();
    const ul = document.querySelector(".recent_chart");
    if (ul) {
      ul.innerHTML = "";
    }
  });