const container = document.getElementById("cryptoContainer");

const coins = ["bitcoin", "ethereum", "solana", "cardano"];

async function fetchPrices(){

    try{
        const response = await fetch(
            `https://api.coingecko.com/api/v3/simple/price?ids=${coins.join(",")}&vs_currencies=usd&include_24hr_change=true`
        );

        const data = await response.json();

        container.innerHTML = "";

        coins.forEach(coin => {

            const price = data[coin].usd;
            const change = data[coin].usd_24h_change;

            const card = document.createElement("div");
            card.classList.add("card");

            const changeClass = change >= 0 ? "positive" : "negative";

            card.innerHTML = `
                <h2>${coin.toUpperCase()}</h2>
                <div class="price">$ ${price.toLocaleString()}</div>
                <div class="${changeClass}">
                    24h: ${change.toFixed(2)}%
                </div>
            `;

            container.appendChild(card);
        });

    }catch(error){
        container.innerHTML = "<p>Error fetching data. Try again later.</p>";
        console.error(error);
    }
}

/* Initial Load */
fetchPrices();

/* Auto Update Every 10 Seconds */
setInterval(fetchPrices, 10000);
