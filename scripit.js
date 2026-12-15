let asos = document.getElementById("asos");
    let soatlar = document.getElementById("soatlar");

    asos.style.background = "orange";
    asos.style.padding = "40px"; 
    asos.style.textAlign = "center";
    asos.style.margin = "100px auto";
    asos.style.width = "600px";

    soatlar.style.display = "flex";
    soatlar.style.justifyContent = "center";
    soatlar.style.gap = "20px";

    let sonlar = ["soat", "minut", "sekund"];

    for (let i = 0; i < sonlar.length; i++) {
        let a = document.getElementById(sonlar[i]);

        a.style.background = "black";
        a.style.color = "white";
        a.style.padding = "40px";
        a.style.fontSize = "40px";
    }


    
    let son = 0;

    function hisobla() {
        let s = son % 60;
        let m = Math.floor(son / 60) % 60;
        let h = Math.floor(son / 3600);

        document.getElementById("soat").innerHTML =
            String(h).padStart(2, "0");
        document.getElementById("minut").innerHTML =
            String(m).padStart(2, "0");
   
        document.getElementById("sekund").innerHTML =
            String(s).padStart(2, "0");

        son++;
    }



    hisobla();
    setInterval(hisobla, 1000);