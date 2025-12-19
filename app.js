const panel_container = document.querySelector(".panel-container");
const ratings=document.querySelectorAll(".rating");
const btn = document.querySelector(".btn");
let selectedRating = "";

for(let i=0;i<ratings.length;i++)
{
  const rating=ratings[i];
  rating.addEventListener("click",function(){
    
     selectedRating = rating.innerHTML;
    ratings.forEach(element => {
      element.classList.remove("active");
   }); 
 
  
    rating.classList.add("active");
  })
}

btn.addEventListener("click",function(){
  if(selectedRating==="")
  {
    alert("please select any rating ");
  }
  else{
  panel_container.innerHTML=`
    <p class="heart">💖</p>
    <strong>Thank You! </strong>
    <br>
    <strong>Feedback: ${selectedRating} </strong>
  `;
  }
})
