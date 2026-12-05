window.PVIMG={
"img/brises-sombra.webp": "https://images.unsplash.com/photo-1771574208222-cfb813eb67c3?auto=format&fit=crop&w=1600&q=75",
"img/colunas-escuras.webp": "https://images.unsplash.com/photo-1508174516034-a466529afd78?auto=format&fit=crop&w=1600&q=75",
"img/colunas-luz.webp": "https://images.unsplash.com/photo-1600856506316-db98a9808c8f?auto=format&fit=crop&w=1600&q=75",
"img/colunata.webp": "https://images.unsplash.com/photo-1684059830314-2ab744bff90e?auto=format&fit=crop&w=1600&q=75",
"img/concreto-pb.webp": "https://images.unsplash.com/photo-1585821065139-0b7e243489ad?auto=format&fit=crop&w=1600&q=75",
"img/corredor-concreto.webp": "https://images.unsplash.com/photo-1653827518958-42070ce51ca9?auto=format&fit=crop&w=1600&q=75",
"img/corrimao-sombra.webp": "https://images.unsplash.com/photo-1670303690242-d558ca1958b2?auto=format&fit=crop&w=1600&q=75",
"img/escada-claraboia.webp": "https://images.unsplash.com/photo-1732408078193-e6a38af7ecca?auto=format&fit=crop&w=1600&q=75",
"img/escada-luz.webp": "https://images.unsplash.com/photo-1666118885048-4de397a7d196?auto=format&fit=crop&w=1600&q=75",
"img/fachada-vertical.webp": "https://images.unsplash.com/photo-1481253127861-534498168948?auto=format&fit=crop&w=1600&q=75",
"img/faixas-concreto.webp": "https://images.unsplash.com/photo-1772920908209-9429cbc4d96a?auto=format&fit=crop&w=1600&q=75",
"img/galeria-luz.webp": "https://images.unsplash.com/photo-1531591022136-eb8b0da1e6d0?auto=format&fit=crop&w=1600&q=75",
"img/grade-fachada.webp": "https://images.unsplash.com/photo-1787001251133-adef19b741bc?auto=format&fit=crop&w=1100&q=75",
"img/lombadas.webp": "https://images.unsplash.com/photo-1765969934461-2f945e5aacb8?auto=format&fit=crop&w=1600&q=75",
"img/luz-parede.webp": "https://images.unsplash.com/photo-1521811628991-7a3ea581f7d1?auto=format&fit=crop&w=1600&q=75",
"img/mesa-janela.webp": "https://images.unsplash.com/photo-1631246957572-0c49e4ee6ff4?auto=format&fit=crop&w=1600&q=75",
"img/papeis.webp": "https://images.unsplash.com/photo-1775163024488-e88e4a71179f?auto=format&fit=crop&w=1600&q=75",
"img/pilares.webp": "https://images.unsplash.com/photo-1787815992747-f2c8fc5a7fc6?auto=format&fit=crop&w=1600&q=75",
"img/quina-concreto.webp": "https://images.unsplash.com/photo-1681676991412-0d3b062ac792?auto=format&fit=crop&w=1600&q=75",
"img/rio-predios.webp": "https://images.unsplash.com/photo-1617602820469-b3dcaf2b8b40?auto=format&fit=crop&w=1600&q=75",
"img/sala-escura.webp": "https://images.unsplash.com/photo-1758520145147-c30bc656f314?auto=format&fit=crop&w=1600&q=75",
"img/sala-reuniao.webp": "https://images.unsplash.com/photo-1779700210487-a01758a3c55a?auto=format&fit=crop&w=1100&q=75",
"img/sombra-curva.webp": "https://images.unsplash.com/photo-1758578468201-91a9e3cb51ee?auto=format&fit=crop&w=1600&q=75",
"img/sombra-poste.webp": "https://images.unsplash.com/photo-1521030283239-29a2fddcbfbd?auto=format&fit=crop&w=1600&q=75"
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
