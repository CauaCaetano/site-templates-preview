window.PVIMG={
"img/alinhador-luz.webp": "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1100&q=75",
"img/alinhador-mao.webp": "https://images.unsplash.com/photo-1777793636393-a0fec488f3fb?auto=format&fit=crop&w=1100&q=75",
"img/clareamento.webp": "https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?auto=format&fit=crop&w=1600&q=75",
"img/consultorio-equipo.webp": "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1600&q=75",
"img/consultorio-janela.webp": "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=75",
"img/detalhe-vaso.webp": "https://images.unsplash.com/photo-1631125915902-d8abe9225ff2?auto=format&fit=crop&w=1100&q=75",
"img/escala-cor.webp": "https://images.unsplash.com/photo-1660737217837-95f00b9eae53?auto=format&fit=crop&w=1600&q=75",
"img/escaneamento-tela.webp": "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1600&q=75",
"img/fachada-luz.webp": "https://images.unsplash.com/photo-1783685155416-2fe75e8adf39?auto=format&fit=crop&w=1100&q=75",
"img/hero-arco.webp": "https://images.unsplash.com/photo-1779216276738-68927585c8c9?auto=format&fit=crop&w=1100&q=75",
"img/instrumentos-bandeja.webp": "https://images.unsplash.com/photo-1777331903190-341a3dd0441b?auto=format&fit=crop&w=1600&q=75",
"img/modelo-digital.webp": "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=75",
"img/modelo-ortodontia.webp": "https://images.unsplash.com/photo-1648140918447-fcd67d84da53?auto=format&fit=crop&w=1100&q=75",
"img/modelo-transparente.webp": "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?auto=format&fit=crop&w=1600&q=75",
"img/modelos-impressos.webp": "https://images.unsplash.com/photo-1687811267358-1cdecc3025f7?auto=format&fit=crop&w=1100&q=75",
"img/planejamento-tela.webp": "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1600&q=75",
"img/recepcao-painel.webp": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=75",
"img/travertino-claro.webp": "https://images.unsplash.com/photo-1780253460324-9d49f88c74fc?auto=format&fit=crop&w=1600&q=75"
};
(function(){
  window.pvimg=function(n){return (window.PVIMG||{})['img/'+n+'.webp']||('img/'+n+'.webp');};
  function add(){
    if(document.getElementById('pv-banner'))return;
    var d=document.createElement('div');d.id='pv-banner';d.textContent='Live preview — photos not included';
    d.setAttribute('style','position:fixed;left:12px;bottom:12px;z-index:2147483000;background:rgba(17,17,17,.88);color:#fff;font:600 12px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;letter-spacing:.02em;padding:8px 12px;border-radius:999px;pointer-events:none;box-shadow:0 2px 10px rgba(0,0,0,.25)');
    document.body.appendChild(d);
  }
  if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
})();
