var myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

var raw = JSON.stringify({
  "nameAndSurname": "nameAndSurname",
  "DNIorNIE": "DNIorNIE",
  "email": "email",
  "phoneNumber": "phoneNumber",
  "commentary": "commentary"
});

var requestOptions = {
  method: 'POST',
  headers: myHeaders,
  body: raw,
  redirect: 'follow'
};

fetch("localhost:3000/form/participates", requestOptions)
  .then(response => response.text())
  .then(result => console.log(result))
  .catch(error => console.log('error', error));