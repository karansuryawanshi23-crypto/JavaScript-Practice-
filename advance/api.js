// JSON.parse(data) Methond To parse A string into a js Object
// JSON.Stringify(json) Method To pars a JS Object Data  into JSON

let jsonData = '{"fact": " Karan Got Offer From Startup. " ,"Package" : 15 }';

// string data into javscript object
// normal data is not acceseble
// only objects is accesible in javascript

let ValidRes = JSON.parse(jsonData);
console.log(ValidRes);
console.log(ValidRes.package);

// Parse Means Transfering one format too another format

// stringyfy method convert data (object) into json format

// POSTMAN TOOL is used to Testing Api Requests

let url = "https://catfact.ninja/fact";

fetch(url)
  .then((Response) => {
    console.log(Response);
  })
  .catch((err) => {
    console.log("Error --", err);
  });

//
