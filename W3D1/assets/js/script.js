/* selezionare tutte le frecce
assegnare l'evento
conteggiare lo spazio a disposizione .clientWidth //  .scrollWidth
far scrollare la sezione (cfr. quanto spazio rimane)
.scrollTo per spostarmi verso destra
*/

document.querySelectorAll("section button.btn-right").forEach(function (freccia) {
    //faccio qualcosa per ogni freccia che trovo
    freccia.addEventListener("click", function () {
        //cosa farà la function legata all'evento
        const riga = document.getElementById(freccia.dataset.target)
        const pagina = riga.clientWidth
        const fondo = riga.scrollWidth - riga.clientWidth
        let destinazione = Math.min(riga.scrollLeft + pagina, fondo)
        if (destinazione - riga.scrollLeft < 1) {
            destinazione = 0
        }
        riga.scrollTo({ left: destinazione, behavior: 'smooth' })
    })
})

document.querySelectorAll("section button.btn-left").forEach(function (freccia) {
    //faccio qualcosa per ogni freccia che trovo
    freccia.addEventListener("click", function () {
        //cosa farà la function legata all'evento
        const riga = document.getElementById(freccia.dataset.target)
        const pagina = riga.clientWidth
        const fondo = riga.scrollWidth - riga.clientWidth
        let destinazione = Math.max(riga.scrollLeft - pagina, 0)
        if (riga.scrollLeft - destinazione < 1) {
            destinazione = fondo
        }
        riga.scrollTo({ left: destinazione, behavior: 'smooth' })
    })
})

