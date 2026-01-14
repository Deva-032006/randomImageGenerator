const imgcontainer=document.querySelector(".img_container")
const btn1=document.querySelector(".btn")

btn1.addEventListener("click",()=>{
    Img=10
    loadMore()
})

function loadMore(){
    for(let i=0;i<Img;i++){
        const newImg=document.createElement("img")
        newImg.src=`https:picsum.photos/300?random=${Math.floor(Math.random()*1000)}`
        imgcontainer.appendChild(newImg)
    }
}