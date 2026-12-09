export const routes=Object.freeze(["home","library","practice","progress"]);
export function getRoute(hash){const name=String(hash||"").replace(/^#/,"");return routes.includes(name)?name:"home";}
export function dashboardStats(progress){return {sessions:progress.sessions,uniqueAnswered:new Set(progress.seen).size};}
