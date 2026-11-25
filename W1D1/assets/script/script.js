/*

EXTRA Crea con JavaScript la funzionalità per rimuovere 
il link "twitter" sotto alla sezione "Altro" nell'elemento 
"aside". Deve avvenire al caricamento della pagina, automticamente.
*/


function removeElement() {
    const twitterElement = document.querySelector("aside.blog-sidebar>div:nth-child(3)>ol>li:nth-child(2)")
    twitterElement.remove()
}
removeElement()

/*

EXTRA Crea con JavaScript la funzionalità per rimuovere il 
corrispondente elemento padre dal DOM cliccando sul link 
"Continua a leggere".
*/

function removeParentReadMore() {
    const readMore = document.querySelectorAll("div>div>a.stretched-link")
    for (i = 0; i < readMore.length; i++) {
        readMore[i].addEventListener("click", () => {
            const parentDelete = document.querySelector("div.mb-2>div")
            parentDelete.remove()
        })
    }


}

removeParentReadMore()

/*

EXTRA Crea con JavaScript la funzionalità per creare un alert col nome 
dell'autore ogni volta che il cursore passa sopra l'autore del post.

*/

function authorAlert() {
    const authorName = document.querySelectorAll("div.blog-main>div>p.blog-post-meta>a")
    for (i = 0; i < authorName.length; i++) {
        const singleName = authorName[i].textContent
        authorName[i].addEventListener("mouseover", () => {
            alert(`nome dell'autore: ${singleName}`)
        })
    }
}

authorAlert()