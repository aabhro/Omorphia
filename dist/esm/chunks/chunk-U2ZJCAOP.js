/*! Omorphia v2.0.0-rc.1 | MIT | https://github.com/aabhro/Omorphia */
var c=(n,u)=>{let l=null,e=(...t)=>{l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,n(...t)},u)};return e.cancel=()=>{l!==null&&clearTimeout(l),l=null},e};export{c as a};
