// array_list
// array_box 가 오픈되어있으면 opened class 추가
const arrayBox = document.querySelector(".array_box");
const arrayBtn = document.querySelector(".btn_now");
const arrayList = document.querySelector(".array_list");
arrayBtn.addEventListener("click", () => {
  arrayBox.classList.toggle("opened");
  arrayList.classList.toggle("opened");
  arrayBtn.classList.toggle("opened");
});

// array_list li 클릭시 active교체, array_name 변경, array_box 닫기
const arrayName = document.querySelector(".array_name");
arrayList.querySelectorAll("li").forEach((li) => {
  li.addEventListener("click", () => {
    // 모든 li에서 active class 제거
    arrayList.querySelectorAll("li").forEach((listItem) => {
      listItem.classList.remove("active");
    });
    // 클릭된 li에 active class 추가
    li.classList.add("active");

    // array_name 변경
    arrayName.textContent = li.textContent;

    // array_box 닫기
    arrayBox.classList.remove("opened");
    arrayList.classList.remove("opened");
    arrayBtn.classList.remove("opened");
  });
});

// product_list에 db.json 넣기
fetch("db.json")
  .then((r) => r.json())
  .then((data) => {
    const products = data.product;
    let filteredProducts = [...products];
    let currentIndex = 0;
    const itemsPerLoad = 12;

    const template = document.getElementById("product_individual");
    const wrapper = document.getElementById("product");

    // 기존 템플릿은 숨기고 복제본만 사용
    template.style.display = "none";

    // 상품 렌더링
    function renderProducts() {
      const slice = filteredProducts.slice(currentIndex, currentIndex + itemsPerLoad);

      slice.forEach((item) => {
        const product = template.cloneNode(true);
        product.removeAttribute('id');
        product.style.display = '';

        // JSON 키값 채우기
        const imgEl = product.querySelector(".product_img img");
        const nameEl = product.querySelector(".product_name");
        const originalEl = product.querySelector(".original_price");
        const discountEl = product.querySelector(".discount_rate");
        const saleEl = product.querySelector(".sale_price");

        const price = Number(item.price) || 0;
        const discount = item.discount ? Number(item.discount) : 0; // discount 없으면 0
        const salePrice = Math.round(price * (1 - discount / 100));

        imgEl.src = item.image;
        imgEl.alt = item.name || "";
        nameEl.textContent = item.name || "";
        // discount가 없으면 originalEl 제거
        if (discount === 0) {
          originalEl.remove(); //원가 html 제거
          discountEl.remove(); // 할인율 표시 제거
        } else {
          originalEl.textContent = price ? `${price.toLocaleString()}원` : "";
          discountEl.textContent = `${discount}%`;
        }
        saleEl.textContent = salePrice ? `${salePrice.toLocaleString()}원` : "";

        wrapper.appendChild(product);
      });

      currentIndex += slice.length;
      document.querySelector('.product_count').textContent = filteredProducts.length;
    }

    // 초기 렌더링
    renderProducts();

    // 무한 스크롤(스크롤 끝 근처에서 추가 로딩)
    let isLoading = false;
    window.addEventListener('scroll', () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollBottom >= docHeight - 500 && !isLoading) {
        if (currentIndex < filteredProducts.length) {
          isLoading = true;
          setTimeout(() => {
            renderProducts();
            isLoading = false;
          }, 300); //로딩시간 0.3초
        }
      }
    });

    // 필터 기능(tag 기반)
    document.querySelectorAll('.product_filter .filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        // active class 교체
        document.querySelectorAll('.product_filter .filter').forEach((f) => f.classList.remove('active'));
        btn.classList.add('active');

        const tag = btn.dataset.tag;
        filteredProducts =
          tag === "전체"
            ? [...products]
            : products.filter((p) => (p.tags || "전체") === tag);

        // 기존 상품 초기화 후 다시 렌더링
        wrapper.innerHTML = '';
        currentIndex = 0;
        renderProducts();
      });
    });
  })
  .catch((err) => {
    console.error('db.json 로드 실패: ', err);
  });

// shop_list sub메뉴 열고 닫기
const shopList = document.querySelectorAll('.shop_main_list>li>a');

shopList.forEach(li => {
  li.addEventListener('click', (e) => {
    e.preventDefault();

    const subList = li.nextElementSibling;
    const allList=document.querySelectorAll('.shop_sub_list')

    // 모든 서브 메뉴 닫기
    allList.forEach(sub=>{
      if(sub !== subList){
        sub.classList.remove('open');
      }
    });

    // 클릭한 메뉴 토글
    subList.classList.toggle('open');
  });
});