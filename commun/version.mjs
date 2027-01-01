/* © 2026 Arnaud Debaecker. Tous droits réservés. Toute reproduction ou modification sans autorisation est interdite. Les ressources tierces gardent leur licence. */
const e=await fetch(new URL("../mises-a-jour.html",import.meta.url)),t=new DOMParser().parseFromString(await e.text(),"text/html"),r=t.querySelector(".ligne small").textContent.replace("version ","V");export{r as version};
