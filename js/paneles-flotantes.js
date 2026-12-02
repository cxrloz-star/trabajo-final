/* Controles independientes de ficha y chat, junto al botón Abrir panel. */
(() => {
  const style = document.createElement('style');
  style.textContent = `
    #panelesFlotantes{
      position:fixed;
      top:calc(8px + env(safe-area-inset-top,0px));
      left:132px;
      z-index:21;
      display:flex;
      flex-direction:row;
      gap:7px;
      flex-wrap:nowrap;
      align-items:center;
      max-width:calc(100vw - 145px);
    }
    #panelesFlotantes button{
      white-space:nowrap;
      background:#102638;
      color:#fff;
      border:1px solid #42829b;
      border-radius:8px;
      padding:7px 11px;
      font:600 12px Arial,sans-serif;
      cursor:pointer;
      box-shadow:0 3px 12px #0006;
    }
    #panelesFlotantes button:hover{border-color:#f5b700}
    #panelesFlotantes button[aria-expanded="false"]{border-color:#f5b700;color:#ffd94d}
    #pro[hidden],#mp[hidden]{display:none!important}
    @media(max-width:520px){
      #panelesFlotantes{left:126px;gap:4px;max-width:calc(100vw - 132px)}
      #panelesFlotantes button{padding:7px 6px;font-size:10px}
      #panelToggle{padding:7px 9px;font-size:11px}
    }
  `;
  document.head.append(style);

  const bar = document.createElement('nav');
  bar.id = 'panelesFlotantes';
  bar.setAttribute('aria-label', 'Controles de ficha y chat');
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
    });
  }

  connect('toggleFicha', 'pro', 'ficha');
  connect('toggleChat', 'mp', 'chat');
})();
