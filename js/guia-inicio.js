/* Ventana de bienvenida: acceso, guía del panel y créditos del proyecto. */
(() => {
  const style = document.createElement('style');
  style.textContent = `
    #guiaBienvenida{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:18px;background:rgba(2,8,18,.78);backdrop-filter:blur(7px);font-family:Arial,sans-serif;color:#edf5ff}
    #guiaBienvenida[hidden]{display:none}
    #guiaBienvenida .gb-card{width:min(680px,96vw);max-height:min(88vh,820px);overflow:auto;background:linear-gradient(145deg,#10243a,#071321 72%);border:1px solid #43839b;border-radius:16px;box-shadow:0 22px 70px #000b;padding:22px}
    #guiaBienvenida .gb-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
    #guiaBienvenida h2{margin:0 0 6px;font-size:clamp(20px,4vw,27px);color:#fff}
    #guiaBienvenida .gb-sub{margin:0;color:#9eb6cb;font-size:13px}
    #guiaBienvenida h3{font-size:15px;color:#ffd45a;margin:18px 0 8px}
    #guiaBienvenida p,#guiaBienvenida li{font-size:13px;line-height:1.55;color:#dce8f5}
    #guiaBienvenida ol{padding-left:20px;margin:7px 0}
    #guiaBienvenida .gb-links{display:flex;gap:9px;flex-wrap:wrap;margin-top:12px}
    #guiaBienvenida a.gb-link,#guiaBienvenida button.gb-close{display:inline-flex;align-items:center;justify-content:center;border-radius:8px;padding:9px 13px;text-decoration:none;font-weight:700;font-size:13px}
    #guiaBienvenida a.gb-link{background:#f5b700;color:#172033}
    #guiaBienvenida a.gb-link.secondary{background:#17354b;color:#e8f6ff;border:1px solid #43839b}
    #guiaBienvenida button.gb-close{border:1px solid #64849c;background:#132c42;color:white;cursor:pointer}
    #guiaBienvenida .gb-authors{display:flex;flex-wrap:wrap;gap:7px}
    #guiaBienvenida .gb-authors span{background:#18334a;border:1px solid #31556e;border-radius:20px;padding:7px 10px;font-size:12px;color:#e8f4ff}
    #guiaBienvenida .gb-foot{display:flex;justify-content:flex-end;margin-top:18px}
  `;
  document.head.append(style);

  const modal = document.createElement('section');
  modal.id = 'guiaBienvenida';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'gb-title');
  modal.innerHTML = `
    <div class="gb-card">
      <div class="gb-head">
        <div><h2 id="gb-title">Bienvenido al Pabellón modular SENATI</h2><p class="gb-sub">Guía rápida para ingresar y recorrer el entorno 3D.</p></div>
        <button type="button" class="gb-close" id="gb-x" aria-label="Cerrar guía">✕</button>
      </div>
      <h3>1. Cómo iniciar sesión</h3>
      <ol>
        <li>Si ya tienes una cuenta, pulsa <b>Iniciar sesión</b>, escribe tu nombre de usuario y contraseña, y entra.</li>
        <li>Si todavía no tienes cuenta, pulsa <b>Crear cuenta</b>. Completa nombre de usuario, correo válido y una contraseña de al menos 8 caracteres.</li>
        <li>Al terminar el registro, vuelve a <b>Iniciar sesión</b> con tu nombre de usuario y contraseña. Necesitas iniciar sesión para participar en el chat global.</li>
      </ol>
      <div class="gb-links">
        <a class="gb-link" href="auth/login.php">Iniciar sesión</a>
        <a class="gb-link secondary" href="auth/register.php">Crear cuenta</a>
      </div>
      <h3>2. Cómo usar el panel</h3>
      <ol>
        <li><b>Abrir panel / Ocultar panel:</b> muestra u oculta el menú principal de configuración del visor.</li>
        <li><b>Mostrar ficha / Ocultar ficha:</b> abre o esconde la ficha con los datos del proyecto.</li>
        <li><b>Mostrar chat / Ocultar chat:</b> abre o esconde el chat global. Para enviar mensajes, inicia sesión y escribe en el cuadro inferior.</li>
        <li>Los tres controles están en la parte superior izquierda y funcionan por separado.</li>
      </ol>
      <p><b>Controles del recorrido:</b> usa W, A, S, D o las flechas para moverte; Shift para correr; Espacio para saltar; C para agacharte; E para interactuar; V para cambiar la cámara y el mouse para mirar alrededor.</p>
      <h3>3. Autores</h3>
      <div class="gb-authors">
        <span>Keniber Diaz</span><span>Carlos Chávez</span><span>Miguel Palomino</span><span>Alexis Riva</span><span>Alessandro Gutierrez</span>
      </div>
      <div class="gb-foot"><button type="button" class="gb-close" id="gb-ok">Entendido, entrar al visor</button></div>
    </div>`;
  document.body.append(modal);

  const close = () => {
    modal.hidden = true;
    document.getElementById('panelToggle')?.focus();
  };
  modal.querySelector('#gb-x').addEventListener('click', close);
  modal.querySelector('#gb-ok').addEventListener('click', close);
  modal.addEventListener('click', event => { if (event.target === modal) close(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.hidden) close();
  });
})();
