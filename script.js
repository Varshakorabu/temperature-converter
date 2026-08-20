const convertBtn = document.getElementById("convertBtn");
const tempInput = document.getElementById("tempInput");
const themeBtn = document.getElementById("themeBtn");

convertBtn.addEventListener("click", convertTemp);

tempInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        convertTemp();
    }
});

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

function convertTemp(){

    let temp = parseFloat(tempInput.value);
    let unit = document.getElementById("unit").value;

    let result = document.getElementById("result");
    let emojiDiv = document.getElementById("weatherEmoji");

    if(isNaN(temp)){
        result.innerHTML =
        "❌ Please enter a valid number";
        emojiDiv.innerHTML = "";
        return;
    }

    if(unit === "c" && temp < -273.15){
        result.innerHTML =
        "❌ Below absolute zero is impossible!";
        emojiDiv.innerHTML = "";
        return;
    }

    if(unit === "f" && temp < -459.67){
        result.innerHTML =
        "❌ Below absolute zero is impossible!";
        emojiDiv.innerHTML = "";
        return;
    }

    if(unit === "k" && temp < 0){
        result.innerHTML =
        "❌ Below absolute zero is impossible!";
        emojiDiv.innerHTML = "";
        return;
    }

    let c,f,k;

    if(unit === "c"){
        c = temp;
        f = (temp * 9/5) + 32;
        k = temp + 273.15;
    }

    if(unit === "f"){
        c = (temp - 32) * 5/9;
        f = temp;
        k = c + 273.15;
    }

    if(unit === "k"){
        c = temp - 273.15;
        f = (c * 9/5) + 32;
        k = temp;
    }

    result.innerHTML = `
        Celsius: ${c.toFixed(2)} °C <br>
        Fahrenheit: ${f.toFixed(2)} °F <br>
        Kelvin: ${k.toFixed(2)} K
    `;

    if(c < 0){
        emojiDiv.innerHTML = "🥶";
        document.body.style.background =
        "linear-gradient(135deg,#74ebd5,#ACB6E5)";
    }
    else if(c > 30){
        emojiDiv.innerHTML = "🔥";
        document.body.style.background =
        "linear-gradient(135deg,#ff9966,#ff5e62)";
    }
    else{
        emojiDiv.innerHTML = "😊";
        document.body.style.background =
        "linear-gradient(135deg,#4facfe,#00f2fe)";
    }
}