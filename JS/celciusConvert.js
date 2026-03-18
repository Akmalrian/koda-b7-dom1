
const inputSuhu = document.getElementById('inputSuhu');
const btnKonversi = document.getElementById('btnKonversi');
const hasilKonversiCelcius = document.getElementById('hasilKonversi');
const hasilKonversiFarenheit = document.getElementById('hasilKonversi');
const hasilKonversiReamur = document.getElementById('hasilKonversi');

function konversiSuhu() {
    const celsius = parseFloat(inputSuhu.value);
    hasil = (celsius * 9/5) + 32;
    simbolF = '°F';
    simbolK = '°K';
    simbolR = '°R';
    kelvin = celsius + 273
    reamur = celsius * 4/5
    hasilKonversiFarenheit.innerText = `${hasil} ${simbolF}
    ${kelvin} ${simbolK}
    ${reamur} ${simbolR}`;
}

btnKonversi.addEventListener('click', konversiSuhu);
