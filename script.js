const root=document.documentElement;
let theme;
try{theme=localStorage.getItem("portfolio-theme")}catch(e){}
if(theme==="dark")root.classList.add("dark");
document.querySelector("#theme").addEventListener("click",()=>{
 const dark=root.classList.toggle("dark");
 try{localStorage.setItem("portfolio-theme",dark?"dark":"light")}catch(e){}
});
const expand=document.querySelector("#expand");
expand.addEventListener("click",()=>{
 const show=expand.getAttribute("aria-expanded")!=="true";
 expand.setAttribute("aria-expanded",String(show));
 document.querySelector("#details").hidden=!show;
 expand.innerHTML=show?'Hide project details <span aria-hidden="true">−</span>':'View project details <span aria-hidden="true">+</span>';
});
const captions={extended:"Extended configuration",grasp:"Power grasp configuration",pinch:"Precision pinch configuration"};
document.querySelectorAll(".tab").forEach(button=>button.addEventListener("click",()=>{
 const pose=button.dataset.pose;
 if(!captions[pose])return;
 document.querySelectorAll(".tab").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
 const img=document.querySelector("#pose");
 img.src="./"+pose+".webp";
 img.alt=captions[pose]+" — CAD model";
 document.querySelector("#caption").textContent=captions[pose]+" — static CAD pose.";
}));
document.querySelector("#year").textContent=new Date().getFullYear();
