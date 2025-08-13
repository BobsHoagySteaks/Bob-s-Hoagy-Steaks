async function loadMenu(){
  const res = await fetch('menu.json');
  const data = await res.json();
  document.querySelector('#address').textContent = data.contact.address;
  document.querySelector('#phone').textContent = data.contact.phone;
  document.querySelector('#phoneLink').href = 'tel:' + data.contact.phone.replace(/[^\d]/g,'');
  const hours = data.contact.hours || [];
  document.querySelector('#hours').innerHTML = hours.map(h=>`<li>${h}</li>`).join('');

  const menuRoot = document.querySelector('#menu-root');
  data.sections.forEach(sec=>{
    const el = document.createElement('section');
    el.className = 'card section';
    el.innerHTML = `
      <h2>${sec.title}</h2>
      ${sec.note ? `<div class="note">${sec.note}</div>` : ''}
      <ul class="menu-list">
        ${sec.items.map(([name, price])=>`
          <li class="menu-item">
            <span>${name}</span>
            <strong>$${price}</strong>
          </li>
        `).join('')}
      </ul>
    `;
    menuRoot.appendChild(el);
  });
}
loadMenu();
