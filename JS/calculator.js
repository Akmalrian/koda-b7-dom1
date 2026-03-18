const grid = document.getElementById('button-grid');
const screen = document.getElementById('screen');

const buttons = [
    { label: 'Deg', type: 'func' }, { label: 'Rad', type: 'func' }, { label: 'x!', type: 'func' }, { label: '(', type: 'func' }, { label: ')', type: 'func' }, { label: '%', type: 'func' }, { label: 'AC', type: 'func' },
    { label: 'Inv', type: 'func' }, { label: 'sin', type: 'func' }, { label: 'ln', type: 'func' }, { label: '7', type: 'num' }, { label: '8', type: 'num' }, { label: '9', type: 'num' }, { label: '÷', type: 'func' },
    { label: 'π', type: 'func' }, { label: 'cos', type: 'func' }, { label: 'log', type: 'func' }, { label: '4', type: 'num' }, { label: '5', type: 'num' }, { label: '6', type: 'num' }, { label: '×', type: 'func' },
    { label: 'e', type: 'func' }, { label: 'tan', type: 'func' }, { label: '√', type: 'func' }, { label: '1', type: 'num' }, { label: '2', type: 'num' }, { label: '3', type: 'num' }, { label: '-', type: 'func' },
    { label: 'Ans', type: 'func' }, { label: 'EXP', type: 'func' }, { label: 'xʸ', type: 'func' }, { label: '0', type: 'num' }, { label: '.', type: 'num' }, { label: '=', type: 'equal' }, { label: '+', type: 'func' }
];

let inputSaatIni = "";

buttons.forEach(btn => {
    const buttonElement = document.createElement('button');
    buttonElement.innerText = btn.label;
    
    if (btn.type === 'func') buttonElement.classList.add('btn-func');
    if (btn.type === 'num') buttonElement.classList.add('btn-num');
    if (btn.type === 'equal') buttonElement.classList.add('btn-equal');

    buttonElement.onclick = () => handleKlik(btn.label);
    grid.appendChild(buttonElement);
});

// function handleKlik(label) {
//     if (label === 'AC') {
//         inputSaatIni = "";
//         screen.innerText = "0";
//     } else if (label === '=') {
//         try {
//             // Ganti simbol visual ke operator matematika JS
//             let expression = inputSaatIni.replace(/×/g, '*').replace(/÷/g, '/');
//             inputSaatIni = eval(expression).toString();
//             screen.innerText = inputSaatIni;
//         } catch {
//             screen.innerText = "Error";
//             inputSaatIni = "";
//         }
//     } else {
//         inputSaatIni += label;
//         screen.innerText = inputSaatIni;
//     }
// }
