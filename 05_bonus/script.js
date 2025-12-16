/* Scrivi una funzione che accetti una stringa contenente un nome e restituisca un saluto seguito dal nome fornito. 
Il saluto deve essere :
buongiorno se è mattina (fino alle 13), 
buon pomeriggio se è pomeriggio (fino alle 17) 
e buonasera se è sera (oltre le 17)
*/

const nome = 'Mario';
const ora = prompt("inserisci l'ora")


// Dichiara la funzione qui.
function restituisciSaluto(){
    if (ora<=13){
        return console.log(`ciao ${nome}, buongiorno`)
    } else if (ora<=17){
        return console.log(`ciao ${nome}, buonpomeriggio`)
    } else {
       return console.log(`ciao ${nome}, buonasera`) 
    }


}

// Invoca la funzione qui e stampa il risultato in console

restituisciSaluto(nome)


//Risultato atteso se si passa 'Mario' alle 18: // Buonasera Mario.