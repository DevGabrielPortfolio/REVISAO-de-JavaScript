//Obter os elementos
const areaMouse = document.querySelector('.mouseArea');
const tbody = document.querySelector('.eventData');

// Array de propriedades que queremos monitorar e exibir
const properties = [
  'clientX', 'clientY',
  'pageX', 'pageY',
  'screenX', 'screenY',
  'offsetX', 'offsetY',
  'movementX', 'movementY',
  'ctrlKey', 'shiftKey', 'altKey', 'metaKey',
  'button', 'buttons',
  'type'
];

// Objeto com a descrição de cada propriedade
const descriptions = {
  clientX: 'Posição X do cursor relativa à janela visível (viewport).',
  clientY: 'Posição Y do cursor relativa à janela visível (viewport).',
  pageX: 'Posição X do cursor relativa ao documento inteiro (inclui scroll).',
  pageY: 'Posição Y do cursor relativa ao documento inteiro (inclui scroll).',
  screenX: 'Posição X do cursor em relação à tela do dispositivo.',
  screenY: 'Posição Y do cursor em relação à tela do dispositivo.',
  offsetX: 'Posição X do cursor relativa ao canto esquerdo do elemento alvo.',
  offsetY: 'Posição Y do cursor relativa ao canto superior do elemento alvo.',
  movementX: 'Diferença no eixo X desde o último evento `mousemove`.',
  movementY: 'Diferença no eixo Y desde o último evento `mousemove`.',
  ctrlKey: 'Indica se a tecla Ctrl estava pressionada.',
  shiftKey: 'Indica se a tecla Shift estava pressionada.',
  altKey: 'Indica se a tecla Alt estava pressionada.',
  metaKey: 'Indica se a tecla Meta (Windows ou Command no Mac) estava pressionada.',
  button: 'Botão que gerou o evento (0=esquerdo, 1=meio, 2=direito).',
  buttons: 'Máscara de bits dos botões atualmente pressionados.',
  type: 'Tipo do evento (ex: "mousemove", "click", etc.).'
};

//Função para capturar os movimentos do Mouse



areaMouse.addEventListener('mousemove', (event) => {
  tbody.innerHTML = '';


  properties.forEach(propriedade => {
    const tr = document.createElement('tr');
  
    const tdpropriedade = document.createElement('td');
    tdpropriedade.textContent = propriedade;
    tr.appendChild(tdpropriedade);
  
    const tdValor = document.createElement('td');
    tdValor.classList.add('value', propriedade);
    tdValor.textContent = '-'; 
    tr.appendChild(tdValor);
  
    const tdDescricao = document.createElement('td');
    tdDescricao.textContent = descriptions[propriedade] || '';
    tr.appendChild(tdDescricao);
  
    tbody.appendChild(tr);
  });



  properties.forEach(propriedade => {
    const tdValor = tbody.querySelector(`td.value.${propriedade}`);
    if (tdValor) {
      tdValor.textContent = event[propriedade];
    }
  });
});