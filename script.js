const quotes = [
    "The only way to do great work is to love what you do. – Steve Jobs",
    "Stay hungry, stay foolish. – Steve Jobs",
    "You miss 100% of the shots you don't take. – Wayne Gretzky",
    "The best way to predict the future is to create it. – Peter Drucker",
    "Code is like humor. When you have to explain it, it's bad. – Cory House",
    "Keep it simple, stupid. – Kelly Johnson"
];
 const newQuoteButton = document.getElementById("new");
//  const copyQuoteButton= document.getElementById("copy");
 const qouteButton = document.getElementById("quote");


function randomText(){
   if(quotes.length == 0){
    console.log("not any quotes");
     qouteButton.innerText="No quotes available"
    return;

   }
   const random = Math.floor(Math.random()*quotes.length);
   console.log("Random index:", random,"QUotes:",quotes[random]);
   qouteButton.innerText= quotes[random];
}
 newQuoteButton.addEventListener("click",randomText);
randomText();


