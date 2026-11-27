
const maizeTabs=['overview','balance','exports','sources'];
function setMaizeTab(name){maizeTabs.forEach(t=>{document.getElementById('mi-'+t).hidden=t!==name;document.getElementById('mi-tab-'+t).setAttribute('aria-selected',String(t===name));document.getElementById('mi-tab-'+t).tabIndex=t===name?0:-1});document.querySelector('.mi-content').scrollTop=0}
function openMaizeInfo(){setMaizeTab('overview');document.getElementById('maize-info').showModal();document.querySelector('.mi-close').focus()}
function closeMaizeInfo(){document.getElementById('maize-info').close()}
const originalMaizeRender=render;render=function(){originalMaizeRender();addIndicatorInfoButton()};
document.querySelector('.mi-nav').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let i=maizeTabs.findIndex(t=>document.getElementById('mi-tab-'+t).getAttribute('aria-selected')==='true');i=e.key==='Home'?0:e.key==='End'?3:(i+(e.key==='ArrowRight'?1:3))%4;setMaizeTab(maizeTabs[i]);document.getElementById('mi-tab-'+maizeTabs[i]).focus()});
