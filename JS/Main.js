

var quotes = [
    {quote :"I believe that everything happens for a reason. People change so that you can learn to let go, things go wrong so that you appreciate them when they're right, you believe lies so you eventually learn to trust no one but yourself, and sometimes good things fall apart so better things can fall together",author : "Marilyn Monroe"},
    {quote : "It is better to be hated for what you are than to be loved for what you are not.",author: " Andre Gide, Autumn Leaves"},
    {quote : "Twenty years from now you will be more disappointed by the things that you didn't do than by the ones you did do. So throw off the bowlines. Sail away from the safe harbor. Catch the trade winds in your sails. Explore. Dream. Discover.",author : "H. Jackson Brown Jr., P.S. I Love You"},
    {quote : "Be yourself; everyone else is already taken.",author: "Oscar Wilde"},
    {quote : "So many books, so little time.",author: " Frank Zappa"},
    {quote : "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",author: "Albert Einstein"},
    {quote : "A room without books is like a body without a soul.",author : "Marcus Tullius Cicero"},
    {quote : "Be the change that you wish to see in the world.",author : "Mahatma Gandhi"}
];
var lastIndex = -1;
function newQuote(){
    var randomIndex = Math.floor(Math.random() * quotes.length -1);

    if(randomIndex >= lastIndex && lastIndex !== -1){
        randomIndex++;
    }
    lastIndex = randomIndex;
    document.getElementById("quote").innerHTML =`"${quotes[randomIndex].quote}"`;
    document.getElementById("author").innerHTML = `--${quotes[randomIndex].author}`;
    
}