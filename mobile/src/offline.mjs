export async function prepareOffline({location,navigator,Capacitor},status){
 if(location.protocol!=="https:"||["localhost","127.0.0.1","[::1]"].includes(location.hostname)||Capacitor?.isNativePlatform?.()||!("serviceWorker" in navigator)){status("Offline web preview unavailable here.");return false;}
 try{
  const registration=await navigator.serviceWorker.register("./sw.js",{scope:"./"});
  function update(){status(navigator.serviceWorker.controller&&registration.active?"Offline preview cache ready. Demo content only.":"Preparing offline preview. Reopen after setup.");}
  navigator.serviceWorker.addEventListener("controllerchange",update);
  update();return true;
 }catch{status("Offline setup unavailable. You can still use the online preview.");return false;}
}
