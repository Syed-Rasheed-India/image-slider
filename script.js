let leftbtn = document.getElementById('leftbtn');
let rightbtn = document.getElementById('rightbtn');
let imgContainer = document.getElementById('imgid');

let img_arr = ['img1.jpg','img2.jpg','img3.jpg','img4.webp','img5.webp','img6.jpg','img7.webp','img8.avif'];
let index =0


leftbtn.addEventListener('click',()=>{
    index--;
     if(index<0){
        index =0;
     }
     let random_index = img_arr[index];
     imgContainer.style.backgroundImage = `url(${random_index})`;
     
     imgContainer.style.backgroundSize = "cover"
})

rightbtn.addEventListener('click',()=>{
     index++;
     if(index>img_arr.length-1){
        index = 0;
     }
let random_index = img_arr[index];
     imgContainer.style.backgroundImage = `url(${random_index})`;
     
     imgContainer.style.backgroundSize = "cover"

})


