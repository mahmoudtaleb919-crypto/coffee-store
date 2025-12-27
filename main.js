function renderProducts() {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach((p, index) => {
    const name = currentLang === "ar" ? p.name_ar : p.name_en;

    let options = "";
    p.weights.forEach((w, i) => {
      options += `<option value="${i}">${w.g}g - ${w.price}${currency}</option>`;
    });

    container.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <h3>${name}</h3>

        <select id="weight-${index}">
          ${options}
        </select>

        <button onclick="order(${index})" class="btn">
          ${currentLang === "ar" ? "اطلب عبر واتساب" : "Order via WhatsApp"}
        </button>
      </div>
    `;
  });
}

function order(index) {
  const p = products[index];
  const select = document.getElementById(`weight-${index}`);
  const w = p.weights[select.value];

  const name = currentLang === "ar" ? p.name_ar : p.name_en;

  const text =
    currentLang === "ar"
      ? `مرحبا، بدي اطلب ${name} وزن ${w.g} غرام بسعر ${w.price}${currency}`
      : `Hello, I want to order ${name} ${w.g}g for ${w.price}${currency}`;

  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
    "_blank"
  );
}

function setLang(lang) {
  currentLang = lang;
  document.body.dir = lang === "ar" ? "rtl" : "ltr";
  renderProducts();
}

renderProducts();
