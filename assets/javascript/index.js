const container = document.querySelector(".Cards")

async function GetCards() {
  const endPoint = "https://dummyjson.com/products";
  const res = await axios(endPoint);
  const data = await res.data.products;
  data.forEach(element => {
    const card = document.createElement('div');
    card.classList = "product-card";
    card.innerHTML =
      `
      <img src="${element.thumbnail}" alt="Card Image">
      <span>${element.title}</span>
      <p>${element.price}</p>
      `
    container.appendChild(card);

  });
}
window.onload = () => GetCards();
