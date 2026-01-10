const xhr=new XMLHttpRequest();

xhr.addEventListener('load',()=>{
    console.log(xhr.response);
});
xhr.open('GET','https://supersimplebackend.dev');
xhr.send();

// API-list of url paths that  are supported
//backend api
//backend response types- text, json,html, image