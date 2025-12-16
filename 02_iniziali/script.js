/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */

const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];
const iniziali=[];


// Dichiara la funzione qui.
function estraiIniziali(){
    for (let i=0; i<names.length ;i++){
        let primalettraNome = names[i].charAt(0)
       iniziali.push(primalettraNome)
        
    }
    return iniziali;
}
estraiIniziali();
console.log(iniziali);
