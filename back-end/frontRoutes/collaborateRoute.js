import {handlerInput,nameAndSurname,DNIorNIE,city,email,phoneNumber} from './say.js';

let exe = function () {
var myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

var raw = JSON.stringify({
  "handlerInput": handlerInput,
  "nameAndSurname": nameAndSurname,
  "DNIorNIE": DNIorNIE,
  "city": city,
  "email": email,
  "phoneNumber": phoneNumber
});

var requestOptions = {
  method: 'POST',
  headers: myHeaders,
  body: raw,
  redirect: 'follow'
};

fetch("localhost:3000/form/collaborate", requestOptions)
  .then(response => response.text())
  .then(result => console.log(result))
  .catch(error => console.log('error', error));
};

export let exe;