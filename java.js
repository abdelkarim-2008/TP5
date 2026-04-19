// Exercice 1 
let a = prompt("Entrez le premier nombre :");
let b = prompt("Entrez le deuxième nombre :");

a = Number(a);
b = Number(b);
console.log("Somme = " + (a + b));
console.log("Différence = " + (a - b));
console.log("Produit = " + (a * b));
console.log("Quotient = " + (a / b));


//Exercice
let n = Math.floor(Math.random() * 10) + 1;

let x;
let c = 0;

do {
    x = prompt("Devine le nombre entre 1 et 10 :");
    x = Number(x);
    c++;

    if (x > n) {
        console.log("Plus petit");
    } else if (x < n) {
        console.log("Plus grand");
    }

} while (x != n);

console.log("Bravo !");
console.log("Tentatives = " + c);

// Exercice 3 

// questions
let q = [
    ["Capitale France ?", "Paris"],
    ["2+2 ?", "4"],
    ["Couleur ciel ?", "bleu"]
];

function quiz() {
    let s = 0;

    for (let i = 0; i < q.length; i++) {

        let ques = q[i][0];
        let repC = q[i][1];

        let rep = prompt(ques);

        if (rep == repC) {
            console.log("juste");
            s++;
        } else {
            console.log("faux");
        }
    }

    console.log("score = " + s + "/" + q.length);
}

quiz();
