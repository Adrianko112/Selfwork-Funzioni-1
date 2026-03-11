//creo la funzione che conterrà il gioco

function gioco(tiri){

    //variabili che incrementano con il punteggio degli utenti
    let giocatore1=0;
    let giocatore2=0;

    //ciclo for per incrementare i risultati

    for (let i = 0; i < tiri; i++) {
        //variabili che contengono i risultati
        let tiri_1 = Math.floor(Math.random() * 6) + 1;
        let tiri_2 = Math.floor(Math.random() * 6) + 1;

        //sommo i valori per creare il punteggio 
        giocatore1= giocatore1+tiri_1
        giocatore2= giocatore2+tiri_2
     }

     //uso if/else if per i risultati

     if (giocatore1>giocatore2) {
        console.log(`il giocatore 1 ha vinto con il risultato di ${giocatore1}`);
        
        
     } else if (giocatore2>giocatore1) {
        console.log(`il giocatore due ha vinto con il risultato di ${giocatore2}`);
        
        
     } else {
        console.log(`avete pareggiato con il risultato di ${giocatore1}`);
        
     }

}

//inserisco il prompt per il numero di tiri, metto parseint per estrapolare il numero 

let tiri = parseInt(prompt('quanti tiri volete fare a testa?'));
//faccio partire la funzione
gioco(tiri);


