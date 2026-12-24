// A completed visit only suppresses the initial flash; media readiness is still checked.
export const LOADER_READY_KEY = 'veda-media-ready';
// Independent of hydration: a failed script request must never trap visitors.
export const loaderScript = `(function(){var d=document.documentElement,r=false;try{r=sessionStorage.getItem('${LOADER_READY_KEY}')==='true'}catch(e){}if(!r)d.classList.add('booting');setTimeout(function(){if(d.dataset.loaderManaged!=='true')d.classList.remove('booting')},8000)})()`;
