let area=document.querySelector(".area");
let areaStyle=document.querySelector(".area-style");
let box1=document.querySelector(".box1");
// let box2=document.querySelector(".box2");
// let box3=document.querySelector(".box3");
box1.forEach(box => {
    box1.ondragstart=function(){
        let id=this.id
    }
    box1.ondrag=function(){}
    box1.ondargend=function(){}
    
});

areaStyle.ondragover=function(ev){
    ev.preventDefault();
}
areaStyle.ondragenter=function(ev){
    ev.preventDefault();
}
areaStyle.ondragleave=function(){
    console.log("leave");
    
}
areaStyle.ondrop=function(){
    this.append(box1);
}
