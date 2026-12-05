window.PVIMG={
"img/assinatura-contrato.webp": "https://images.unsplash.com/photo-1763729805496-b5dbf7f00c79?auto=format&fit=crop&w=1100&q=75",
"img/chaves-entrega.webp": "https://images.unsplash.com/photo-1761014586544-53fe5e1f1e25?auto=format&fit=crop&w=1600&q=75",
"img/contrato-anotacoes.webp": "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1600&q=75",
"img/cozinha-inquilino.webp": "https://images.unsplash.com/photo-1708915965975-2a950db0e215?auto=format&fit=crop&w=1600&q=75",
"img/extrato-calculadora.webp": "https://images.unsplash.com/photo-1709880945165-d2208c6ad2ec?auto=format&fit=crop&w=1600&q=75",
"img/hero-torres.webp": "https://images.unsplash.com/photo-1624204386084-dd8c05e32226?auto=format&fit=crop&w=1600&q=75",
"img/pr1021-cozinha.webp": "https://images.unsplash.com/photo-1786053538161-501fbdd89629?auto=format&fit=crop&w=1600&q=75",
"img/pr1021-fachada.webp": "https://images.unsplash.com/photo-1516501312919-d0cb0b7b60b8?auto=format&fit=crop&w=1600&q=75",
"img/pr1034-estar.webp": "https://images.unsplash.com/photo-1774199496664-a9690967be5a?auto=format&fit=crop&w=1600&q=75",
"img/pr1034-fachada.webp": "https://images.unsplash.com/photo-1475875518799-44f63f828ab8?auto=format&fit=crop&w=1600&q=75",
"img/pr1047-ambientes.webp": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=75",
"img/pr1047-studio.webp": "https://images.unsplash.com/photo-1774311237295-a65a4c1ff38a?auto=format&fit=crop&w=1600&q=75",
"img/pr1052-cozinha.webp": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=75",
"img/pr1052-predio.webp": "https://images.unsplash.com/photo-1782297247938-bfc51277b82f?auto=format&fit=crop&w=1600&q=75",
"img/pr1066-condominio.webp": "https://images.unsplash.com/photo-1663293761246-56a9b0693052?auto=format&fit=crop&w=1600&q=75",
"img/pr1066-quarto.webp": "https://images.unsplash.com/photo-1778731525620-ae459167c176?auto=format&fit=crop&w=1600&q=75",
"img/pr1073-casa.webp": "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1100&q=75",
"img/pr1073-sala.webp": "https://images.unsplash.com/photo-1763827513396-5917fc6c84f3?auto=format&fit=crop&w=1600&q=75",
"img/pr1088-janela.webp": "https://images.unsplash.com/photo-1661796428215-04fc2830aae6?auto=format&fit=crop&w=1100&q=75",
"img/pr1088-sala-comercial.webp": "https://images.unsplash.com/photo-1758448500688-3ababa93fd67?auto=format&fit=crop&w=1600&q=75",
"img/pr1091-predio.webp": "https://images.unsplash.com/photo-1565363887715-8884629e09ee?auto=format&fit=crop&w=1100&q=75",
"img/pr1091-sala.webp": "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1600&q=75",
"img/pr1105-quarto.webp": "https://images.unsplash.com/photo-1768487422639-7ba3900d0f02?auto=format&fit=crop&w=1600&q=75",
"img/pr1105-sacadas.webp": "https://images.unsplash.com/photo-1762958266774-95abba6e0685?auto=format&fit=crop&w=1600&q=75",
"img/pr1112-fachada.webp": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1100&q=75",
"img/pr1112-sala.webp": "https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?auto=format&fit=crop&w=1600&q=75",
"img/pr1126-sala.webp": "https://images.unsplash.com/photo-1781794902242-f8578908d640?auto=format&fit=crop&w=1600&q=75",
"img/pr1126-sobrado.webp": "https://images.unsplash.com/photo-1781264896328-c7ce738762fc?auto=format&fit=crop&w=1600&q=75",
"img/pr1134-cozinha.webp": "https://images.unsplash.com/photo-1785535573585-8f962fa3cda5?auto=format&fit=crop&w=1600&q=75",
"img/pr1134-predio.webp": "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1600&q=75",
"img/rp-centro-expandido.webp": "https://images.unsplash.com/photo-1575380591643-b2c92368dc6d?auto=format&fit=crop&w=1600&q=75",
"img/rp-vista-zona-sul.webp": "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=75",
"img/rp-zona-sul-panorama.webp": "https://images.unsplash.com/photo-1625726411847-8cbb60cc71e6?auto=format&fit=crop&w=1600&q=75"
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
