// script.js — DOM-XSS LAB (unsafe on purpose)
(function () {
  // helper to get query param
  function getQueryParam(name) {
    return new URLSearchParams(location.search).get(name) || '';
  }

  // 1) Unsafe: reflect query param directly into innerHTML (HTML context)
  const q = getQueryParam('q');
  // UNSAFE: attacker can inject markup/scripts
  document.getElementById('out-query').innerHTML = q;

  // 2) Unsafe: reflect from location.hash using insertAdjacentHTML
  const hash = (location.hash || '').replace(/^#/, '');
  // parse simple key=value from hash for demo
  const m = new URLSearchParams(hash).get('msg') || '';
  // UNSAFE
  document.getElementById('out-hash').insertAdjacentHTML('beforeend', m);

  // 3) Unsafe: constructing attributes from user input (attribute/DOM context)
  const name = getQueryParam('name');
  // UNSAFE: creating an element and setting innerHTML with uncontrolled input
  const wrapper = document.getElementById('avatar-wrapper');
  wrapper.innerHTML = `<div>Welcome, ${name} <img alt="avatar" src="${name}" /></div>`;

  // 4) Manual injection buttons to demonstrate unsafe vs safe
  document.getElementById('inject').addEventListener('click', () => {
    const v = document.getElementById('manual').value;
    // UNSAFE: direct innerHTML assignment
    const box = document.createElement('div');
    box.innerHTML = `Manual (unsafe): ${v}`;
    wrapper.appendChild(box);
  });

  document.getElementById('safe-inject').addEventListener('click', () => {
    const v = document.getElementById('manual').value;
    // SAFE: use textContent / createTextNode to avoid interpreting as HTML
    const box = document.createElement('div');
    const label = document.createElement('span');
    label.textContent = 'Manual (safe): ';
    const text = document.createTextNode(v);
    box.appendChild(label);
    box.appendChild(text);
    wrapper.appendChild(box);
  });
})();
