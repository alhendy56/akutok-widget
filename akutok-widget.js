(function () {
  if (document.getElementById("akutok-widget")) return;

  const style = document.createElement("style");
  style.innerHTML = `
  #akutok-widget {
    position: fixed;
    right: 16px;
    bottom: 16px;
    z-index: 99999;
    font-family: Arial, sans-serif;
  }
  #akutok-fab {
    width:55px;height:55px;border-radius:50%;
    background:linear-gradient(135deg,#1b2ccb,#3f51ff);
    color:#fff;display:flex;align-items:center;justify-content:center;
    cursor:pointer;font-size:22px;
    box-shadow:0 10px 30px rgba(0,0,0,.3);
  }
  #akutok-panel {
    position:absolute;bottom:70px;right:0;
    background:#fff;border-radius:16px;padding:12px;width:200px;
    box-shadow:0 15px 40px rgba(0,0,0,.25);
    transform:scale(0);transform-origin:bottom right;
    transition:.3s ease;
  }
  #akutok-panel.active { transform:scale(1); }
  .akutok-btn {
    display:block;margin-bottom:8px;padding:12px;
    border-radius:30px;color:#fff;text-align:center;
    text-decoration:none;font-weight:bold;font-size:14px;
  }
  .wa{background:#20B038}
  .ig{background:#F00073}
  .akutok-powered{text-align:center;font-size:11px;color:#888}
  .akutok-powered a{color:#1b2ccb;text-decoration:none;font-weight:bold}
  `;
  document.head.appendChild(style);

  const div = document.createElement("div");
  div.id = "akutok-widget";
  div.innerHTML = `
    <div id="akutok-panel">
      <a href="https://wa.me/201551993368" target="_blank" class="akutok-btn wa">WhatsApp</a>
      <a href="https://instagram.com/aakutok1" target="_blank" class="akutok-btn ig">Instagram</a>
      <div class="akutok-powered">
        Powered by <a href="https://akutok.com" target="_blank">Akutok</a>
      </div>
    </div>
    <div id="akutok-fab">💬</div>
  `;
  document.body.appendChild(div);

  document.getElementById("akutok-fab").onclick = () => {
    document.getElementById("akutok-panel").classList.toggle("active");
  };
})();
