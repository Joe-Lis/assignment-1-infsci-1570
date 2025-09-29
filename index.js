document.querySelectorAll('.menu-item').forEach(item => {
  const minusBtn = item.querySelector('.minus');
  const plusBtn = item.querySelector('.plus');
  const quantity = item.querySelector('.quantity');
  const productName = item.querySelector('h2').textContent.trim(); 

  let count = parseInt(localStorage.getItem(productName)) || 0;
  quantity.textContent = count;

  // Decrease
  minusBtn.addEventListener('click', () => {
    if (count > 0) {
      count--;
      quantity.textContent = count;
      localStorage.setItem(productName, count); 
    }
  });

  plusBtn.addEventListener('click', () => {
    count++;
    quantity.textContent = count;
    localStorage.setItem(productName, count); 
  });
});
