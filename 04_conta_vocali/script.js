/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';


// Dichiara la funzione qui.
function contaVocali(){
    let contatore=0;
    const vocali="aeiou";
    for(let i=0;i<word.length;i++){
        if (vocali.includes(word[i])){
            contatore++;
        }
    }
    return contatore;
}
contaVocali();
console.log(contaVocali());




// Invoca la funzione qui e stampa il risultato in console



//Risultato atteso se si passa 'javascript': 3 (a, a, i)