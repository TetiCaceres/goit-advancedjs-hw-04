import{a as h,S as L,i as s}from"./assets/vendor-CIF6YjI2.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const a of e)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function r(e){const a={};return e.integrity&&(a.integrity=e.integrity),e.referrerPolicy&&(a.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?a.credentials="include":e.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(e){if(e.ep)return;e.ep=!0;const a=r(e);fetch(e.href,a)}})();const b="56163267-d67680dfcd9b48fc177fcac91";async function d(o,t){return(await h.get("https://pixabay.com/api/",{params:{key:b,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,page:t,per_page:15}})).data}const u=document.querySelector(".gallery"),w=new L(".gallery a",{captionsData:"alt",captionDelay:250});function p(o){const t=o.map(r=>`
      <li class="gallery-item">
          <a class="gallery-link" href="${r.largeImageURL}">
            <img
              class="gallery-image"
              src="${r.webformatURL}"
              alt="${r.tags}"
              loading="lazy"
            />
          </a>
          <div class="info">
            <p><b>Likes</b><span>${r.likes}</span></p>
            <p><b>Views</b><span>${r.views}</span></p>
            <p><b>Comments</b><span>${r.comments}</span></p>
            <p><b>Downloads</b><span>${r.downloads}</span></p>
          </div>
        </li>
    `).join("");u.insertAdjacentHTML("beforeend",t),w.refresh()}function S(){u.innerHTML=""}function f(){document.querySelector(".loader").classList.remove("hidden")}function m(){document.querySelector(".loader").classList.add("hidden")}function q(){document.querySelector(".js-load-more").classList.remove("hidden")}function g(){document.querySelector(".js-load-more").classList.add("hidden")}const v=document.querySelector(".form"),P=document.querySelector(".js-load-more"),y=15;let n=1,c="";v.addEventListener("submit",R);P.addEventListener("click",B);async function R(o){if(o.preventDefault(),c=o.target.elements["search-text"].value.trim(),n=1,g(),!c){s.warning({message:"Please enter a search query!",position:"topRight"});return}S(),f();try{const t=await d(c,n);if(t.hits.length===0){s.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}p(t.hits),t.totalHits>y&&q()}catch{s.error({message:"Something went wrong. Please try again later.",position:"topRight"})}finally{m()}o.target.reset()}async function B(){n+=1,f();try{const o=await d(c,n);p(o.hits);const t=document.querySelector(".gallery-item");if(t){const i=t.getBoundingClientRect().height;window.scrollBy({top:i*2,behavior:"smooth"})}n*y>=o.totalHits&&(g(),s.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"}))}catch{s.error({message:"Something went wrong. Please try again later.",position:"topRight"})}finally{m()}}
//# sourceMappingURL=index.js.map
