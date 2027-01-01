/* © 2026 Arnaud Debaecker. Tous droits réservés. Toute reproduction ou modification sans autorisation est interdite. Les ressources tierces gardent leur licence. */
async function n(r){try{return await navigator.clipboard.writeText(r),!0}catch{return prompt("À copier :",r.replaceAll(`
`," ")),!1}}async function e({titre:r,texte:a,adresse:t}){return navigator.share?(await navigator.share({title:r,text:a,url:t}).catch(()=>{}),!1):n(a+`
`+t)}export{n as copier,e as partager};
