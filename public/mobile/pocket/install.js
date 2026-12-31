(()=>{
  const preview=window!==window.top||new URLSearchParams(location.search).has('embed')||new URLSearchParams(location.search).has('shot');
  let promptInstall,ready=false;
  const add=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(!preview&&'serviceWorker' in navigator&&location.protocol!=='file:'){
    navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>navigator.serviceWorker.ready).then(()=>{ready=true}).catch(()=>{});
  }
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptInstall=e});
  const style=document.createElement('style');style.textContent=`
  #jdAppMenu{position:fixed;inset:0;box-sizing:border-box;align-self:center;justify-self:center;inline-size:min(370px,calc(100% - 32px));height:max-content;max-height:88dvh;overflow:auto; background:white;border:none;color:#18181c; margin:auto;padding:24px;text-align:left;border-radius:22px;box-shadow:0 12px 55px #0003;font:15px/1.5 system-ui,sans-serif}
  #jdAppMenu:not([open]){display:none} #jdAppMenu::backdrop{background:#12151e91;backdrop-filter:blur(4px)}
  #jdAppMenu :is(p,strong,small,h2){display:block;font:inherit;color:inherit;margin:0 0 12px;letter-spacing:normal}
  #jdAppMenu h2{font-size:23px;font-weight:720;letter-spacing:-.7px} #jdAppMenu small{font-size:14px;color:#56565e}
  #jdAppMenu a,#jdAppMenu button{border:0;cursor:pointer;width:100%;height:auto;min-height:45px;padding:12px 8px;display:block;font:650 15px/1.35 system-ui;color:#222;text-align:center;background:#f1f1f3;border-radius:13px;margin:9px 0 0;text-decoration:none}
  #jdAppMenu .jdDone{background:#1d2123;color:white}#jdAppMenu [hidden]{display:none}
  `;document.head.append(style);
  const el=document.createElement('dialog');el.id='jdAppMenu';el.setAttribute('aria-label','App options');
  el.innerHTML=`<h2>Pocket Ledger</h2><p>Track expenses, budgets and savings in one place. Bank connections and real transactions are disabled.</p><small id="moduleStatus"></small><p id="moduleHint"></p><button id="moduleInstall" hidden>Install app</button><a href="./index.html" target="_top" id="moduleOpen" hidden>Open full app</a><a href="/#studio-mobile" target="_top">Jane’s mobile portfolio</a><button type="button" class="jdDone" autofocus>Done</button>`;
  document.body.append(el);
  const install=el.querySelector('#moduleInstall'),hint=el.querySelector('#moduleHint');
  el.querySelector('.jdDone').onclick=()=>el.close();
  el.querySelector('#moduleOpen').hidden=!preview;
  document.addEventListener('click',e=>{
    if(!e.target.closest('[data-app-menu]'))return;
    e.preventDefault();
    el.querySelector('#moduleStatus').textContent=preview?'Interactive preview · Changes stay inside this demo.':'Saved in this browser when local storage is available.'+(ready?' Ready for offline use.':'');
    install.hidden=preview||!promptInstall||add;
    hint.textContent=preview?'Open the full app to save changes or add it to your home screen.':add||!install.hidden?'':'To install, look for Add to Home Screen or Install app in your browser’s share or menu options.';
    el.showModal();
  });
  install.onclick=async()=>{if(!promptInstall)return;try{const p=promptInstall;promptInstall=null;install.hidden=true;await p.prompt();await p.userChoice;el.close()}catch{hint.textContent='Try the install option in your browser menu.'}};
})();
