window.onload = function() {
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  const checkoutBtn = document.getElementById('checkout-btn');
  const receipt = document.getElementById('receipt');
  const salesTax = 0.07;

  function updateSummary() {
    let subtotal = 0;
    checkboxes.forEach(function(cb) {
      if (cb.checked) subtotal += parseFloat(cb.value);
    });

    const tax = subtotal * salesTax;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = subtotal + ' g';
    document.getElementById('tax').textContent = tax.toFixed(2) + ' g';
    document.getElementById('total').textContent = total.toFixed(2) + ' g';

    checkoutBtn.disabled = subtotal === 0;
    receipt.classList.add('hidden');
  }

  checkboxes.forEach(function(cb) {
    cb.addEventListener('change', updateSummary);
  });

  checkoutBtn.addEventListener('click', function() {
    let subtotal = 0;
    let itemsHTML = '';

    checkboxes.forEach(function(cb) {
      if (cb.checked) {
        subtotal += parseFloat(cb.value);
        itemsHTML += '<div class="receipt-item"><span>' + cb.dataset.name + '</span><span style="color:#e8c97a;font-family:monospace">' + cb.value + ' g</span></div><div class="receipt-item-desc">' + cb.dataset.desc + '</div>';
      }
    });

    const tax = subtotal * salesTax;
    const total = subtotal + tax;

    document.getElementById('receipt-items').innerHTML = itemsHTML;
    document.getElementById('r-subtotal').textContent = subtotal + ' g';
    document.getElementById('r-tax').textContent = tax.toFixed(2) + ' g';
    document.getElementById('r-total').textContent = total.toFixed(2) + ' g';

    receipt.classList.remove('hidden');
    receipt.scrollIntoView({ behavior: 'smooth' });
  });
};