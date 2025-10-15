fetch("db.json")
  .then((r) => r.json())
  .then((data) => {
    const products = (data.product || []).filter(
      (item) => item.best === true
    );
    const wrapper = document.querySelector(".list_product .swiper-wrapper");
    const template = document.getElementById("product");

    // 기존 템플릿은 숨기고 복제본만 사용
    template.style.display = "none";

    products.forEach((item) => {
      const slide = template.cloneNode(true);
      slide.removeAttribute("id"); // id 중복 방지
      slide.style.display = ""; // 보이도록

      // JSON 키값 채우기
      const imgEl = slide.querySelector(".product_img img");
      const nameEl = slide.querySelector(".product_name");
      const originalEl = slide.querySelector(".original_price");
      const discountEl = slide.querySelector(".discount_rate");
      const saleEl = slide.querySelector(".sale_price");

      const price = Number(item.price) || 0;
      const discount = Number(item.discount) || 0;
      const salePrice = Math.round(price * (1 - discount / 100));

      imgEl.src = item.image;
      imgEl.alt = item.name || "";
      nameEl.textContent = item.name || "";
      originalEl.textContent = price ? `${price.toLocaleString()}원` : "";
      discountEl.textContent = discount ? `${discount}%` : "";
      saleEl.textContent = salePrice ? `${salePrice.toLocaleString()}원` : "";

      wrapper.appendChild(slide);
    });

    // best 영역 스와이퍼 업데이트
    if (typeof bestSwiper !== "undefined") {
      bestSwiper.update();
    }

    // tea:true 제품을 tea_swiper에 렌더링
    const teaProducts = (data.product || []).filter(
      (item) => item.tea === true
    );
    const teaWrapper = document.querySelector(".tea_swiper .swiper-wrapper");
    const teaTemplate = document.querySelector(
      ".tea_swiper .swiper-slide#product"
    );

    if (teaWrapper && teaTemplate) {
      teaTemplate.style.display = "none";

      teaProducts.forEach((item) => {
        const slide = teaTemplate.cloneNode(true);
        slide.removeAttribute("id");
        slide.style.display = "";

        const imgEl = slide.querySelector(".product_img img");
        const nameEl = slide.querySelector(".product_name");
        const originalEl = slide.querySelector(".original_price");
        const discountEl = slide.querySelector(".discount_rate");
        const saleEl = slide.querySelector(".sale_price");

        const price = Number(item.price) || 0;
        const discount = Number(item.discount) || 0;
        const salePrice = Math.round(price * (1 - discount / 100));

        imgEl.src = item.image;
        imgEl.alt = item.name || "";
        nameEl.textContent = item.name || "";
        originalEl.textContent = price ? `${price.toLocaleString()}원` : "";
        discountEl.textContent = discount ? `${discount}%` : "";
        saleEl.textContent = salePrice
          ? `${salePrice.toLocaleString()}원`
          : "";

        teaWrapper.appendChild(slide);
      });

      if (typeof teaSwiper !== "undefined") {
        teaSwiper.update();
      }
    }
  })
  .catch(console.error);