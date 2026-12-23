// Independent of hydration: a failed script request must never trap visitors.
export const loaderScript = `(function(){var d=document.documentElement;d.classList.add('booting');setTimeout(function(){d.classList.remove('booting')},5000)})()`;
