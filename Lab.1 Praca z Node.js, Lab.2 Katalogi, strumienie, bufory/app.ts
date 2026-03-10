const fs = require('fs').promises;

async function operacjeNaPlikach() {
    try {
        const nazwaPliku = 'notatka.txt';
        const tresc = 'Node.js jest niesamowity! To jest tekst zapisany przez moduł fs.';

        // 1. Zapisywanie pliku
        console.log("Zapisuję dane do pliku...");
        await fs.writeFile(nazwaPliku, tresc, 'utf8');
        console.log("Plik został zapisany pomyślnie.");

        // 2. Odczytywanie pliku
        console.log("Odczytuję zawartość...");
        const dane = await fs.readFile(nazwaPliku, 'utf8');

        console.log("--- Zawartość pliku ---");
        console.log(dane);
        console.log("-----------------------");

    } catch (blad) {
        console.error("Wystąpił błąd podczas pracy z plikiem:", blad);
    }
}

operacjeNaPlikach();

