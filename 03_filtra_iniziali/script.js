/* Scrivi una funzione che accetti un'array di stringhe e una lettera e restituisca un array contenente solo le parole che iniziano con quella lettera */

const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];
const nomiFiltrati=[];
const letteraFiltroArray = prompt("inserisci la lettera con cui vuoi filtrare l'array");

// Dichiara la funzione qui.
 

// Dichiara la funzione qui.
function filtraArray(){
    for(let i=0;i<names.length;i++){
        if(names[i].charAt(0)===letteraFiltroArray){
           nomiFiltrati.push(names[i]) 
        }
        
    }
    return nomiFiltrati;
}

filtraArray();

console.log(nomiFiltrati);


// Invoca la funzione qui e stampa il risultato in console



//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]