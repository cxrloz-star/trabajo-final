/* Controles independientes para mostrar u ocultar la ficha y el chat. */
(() => {
  const style = document.createElement('style');
  style.textContent = `
    #panelesFlotantes{position:fixed;right:16px;bottom:318px;z-index:50;display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end;max-width:min(94vw,420px)}
    #panelesFlotantes button{background:rgba(8,19,33,.94);color:#eaf1ff;border:1px solid rgba(56,225,255,.55);border-radius:9px;padding:8px 11px;font:600 12px Arial,sans-serif;box-shadow:0 5px 18px #0008;backdrop-filter:blur(8px)}
    #panelesFlotantes button:hover{border-color:#f5b700;background:#132c43}
    #panelesFlotantes button[aria-expanded="false"]{border-color:#f5b700;color:#ffd94d}
    #pro[hidden],#mp[hidden]{display:none!important}
    @media(max-height:620px){#panelesFlotantes{bottom:258px}}
    @media(max-width:640px){#panelesFlotantes{right:10px;bottom:258px;gap:5px}#panelesFlotantes button{padding:7px 9px;font-size:11px}}
  `;
  document.head.append(style);

  const bar = document.createElement('nav');
  bar.id = 'panelesFlotantes';
  bar.setAttribute('aria-label', 'Controles de paneles');
  bar.innerHTML = '<button type="button" id="toggleFicha" aria-controls="pro" aria-expanded="true">Ocultar ficha</button><button type="button" id="toggleChat" aria-controls="mp" aria-expanded="true">Ocultar chat</button>';
  document.body.append(bar);

  function connect(buttonId, panelId, label) {
    const button = document.getElementById(buttonId);
    button.addEventListener('click', () => {
      const panel = document.getElementById(panelId);
      if (!panel) return;
      panel.hidden = !panel.hidden;
      const visible = !panel.hidden;
      button.setAttribute('aria-expanded', String(visible));
      button.textContent = (visible ? 'Ocultar ' : 'Mostrar ') + label;
      if (panelId === 'mp' && !visible) bar.style.bottom = '16px';
      else if (panelId === 'mp') bar.style.bottom = '';
    });
  }

  connect('toggleFicha', 'pro', 'ficha');
  connect('toggleChat', 'mp', 'chat');
})();
