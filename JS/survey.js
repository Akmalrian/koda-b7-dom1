const title = document.createElement("h1")
title.textContent = "Form Survey Perokok"
title.setAttribute("style", "color : black")

const main = document.querySelector("div")
main.appendChild(title)

const container = document.getElementById('survey-container');

const form = document.createElement('form');

// Nama
const labelNama = document.createElement('label');
labelNama.innerHTML = 'Nama: ';
const inputNama = document.createElement('input');
inputNama.type = 'text';
inputNama.name = 'nama';

// Usia
const labelUsia = document.createElement('label');
labelUsia.innerHTML = 'Usia: ';
const inputUsia = document.createElement('input');
inputUsia.type = 'text';
inputUsia.name = 'usia';

// Gender
const text = document.createElement("p");
text.textContent = "Pilih Jenis Kelamin : ";

form.appendChild(labelNama);
form.appendChild(inputNama);
form.appendChild(document.createElement("br"));

form.appendChild(labelUsia);
form.appendChild(inputUsia);
form.appendChild(document.createElement("br"));

form.appendChild(text);

const pilihan = ['Laki-Laki', 'Perempuan'];

pilihan.forEach((teks, index) => {
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'gender';
  radio.value = teks;
  radio.id = 'gender' + index;

  const label = document.createElement('label');
  label.htmlFor = radio.id;
  label.innerText = teks;

  form.appendChild(radio);
  form.appendChild(label);
  form.appendChild(document.createElement('br'));
});

// Brand
const textBrand = document.createElement("p");
textBrand.textContent = "Pilih Brand Rokok : ";
form.appendChild(textBrand);

const pilihanBrand = ['Djarum', 'Marlboro','Surya','Garam'];

pilihanBrand.forEach((teks, index) => {
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.name = 'brand';
  checkbox.value = teks;
  checkbox.id = 'brand' + index;

  const label = document.createElement('label');
  label.htmlFor = checkbox.id;
  label.innerText = teks;

  form.appendChild(checkbox);
  form.appendChild(label);
  form.appendChild(document.createElement('br'));
});

// Submit
const submitBtn = document.createElement('button');
submitBtn.type = 'submit';
submitBtn.innerHTML = 'Kirim';

form.appendChild(submitBtn);

container.appendChild(form);