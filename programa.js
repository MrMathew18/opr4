            // Contadores para cada clase de pasajero
            var primera = 0;
            var segunda = 0;
            var tercera = 0;
            var primerosmuertos = 0;
            var segundosmuertos = 0;
            var tercerosmuertos = 0;


            // Elementos del HTML donde escribiremos los resultados
            var spanTotal = document.querySelector("#total");
            var grafico   = document.querySelector("#grafico");

            var graficomuertos1 = document.querySelector("#graficomuertos1");
            var graficomuertos2 = document.querySelector("#graficomuertos2");
            var graficomuertos3 = document.querySelector("#graficomuertos3");

            // Leemos el archivo CSV desde internet
            Papa.parse("https://raw.githubusercontent.com/datasciencedojo/datasets/refs/heads/master/titanic.csv", {
                download: true,       // descarga el archivo
                header: true,         // la primera fila son los nombres de columnas
                dynamicTyping: true,  // convierte números automáticamente

                complete: function (results) {

                    // Mostramos el total de pasajeros en el HTML
                    spanTotal.innerHTML = results.data.length;

                    // Revisamos cada fila y contamos por clase
                    results.data.forEach(function(pasajero) {
                        if (pasajero.Pclass == 1) {
                            primera = primera + 1;
                            if(pasajero.Survived == 0){
                                primerosmuertos = primerosmuertos + 1;
                            }
                        } else if (pasajero.Pclass == 2) {
                            segunda = segunda + 1;
                            if(pasajero.Survived == 0){
                                segundosmuertos = segundosmuertos +1;
                            }
                        } else {
                            tercera = tercera + 1;
                            if (pasajero.Survived == 0){
                                tercerosmuertos = tercerosmuertos + 1;
                            }
                        }
                    });

                    // Dibujamos una barra por cada clase dentro del SVG
                    grafico.innerHTML =
                        // Primera clase (oscuro)
                        `<rect x="0" y="0" width="${primera}" height="100" fill="#BE7F16"></rect>
                        <text x="${primera / 2}" y="60" font-size="48" dominant-baseline="middle" text-anchor="middle" fill="#fff">${primera}</text>
                        <text x="${primera / 2}" y="125" font-size="18" dominant-baseline="middle" text-anchor="middle" fill="#333">PRIMERA CLASE</text>` +

                        // Segunda clase (gris medio)#F79E89
                        `<rect x="${primera}" y="0" width="${segunda}" height="100" fill="#FF6C47"></rect>
                        <text x="${primera + segunda / 2}" y="60" font-size="48" dominant-baseline="middle" text-anchor="middle" fill="#fff">${segunda}</text>
                        <text x="${primera + segunda / 2}" y="125" font-size="18" dominant-baseline="middle" text-anchor="middle" fill="#333">SEGUNDA CLASE</text>` +

                        // Tercera clase (claro)
                        `<rect x="${primera + segunda}" y="0" width="${tercera}" height="100" fill="#33211F"></rect>
                        <text x="${primera + segunda + tercera / 2}" y="60" font-size="48" dominant-baseline="middle" text-anchor="middle" fill="#fff">${tercera}</text>
                        <text x="${primera + segunda + tercera / 2}" y="125" font-size="18" dominant-baseline="middle" text-anchor="middle" fill="#333">TERCERA CLASE</text>`;


                       
                     // fin de complete
                    graficomuertos1.innerHTML =
                        `<rect x="0" y="0" width="${primera - primerosmuertos}" height="30" fill="#BE7F16"></rect>
                        <text x="${(primera - primerosmuertos) / 2}" y="18" font-size="14" dominant-baseline="middle" text-anchor="middle" fill="#fff">${primera - primerosmuertos}</text>
                        <text x="${(primera - primerosmuertos) / 2}" y="38" font-size="5" dominant-baseline="middle" text-anchor="middle" fill="#333">VIVEN</text>` +

                         `<rect x="${primera - primerosmuertos}" y="0" width="${primerosmuertos}" height="30" fill="#C9AE7D"></rect>
                        <text x="${(primera - primerosmuertos) + primerosmuertos / 2}" y="18" font-size="14" dominant-baseline="middle" text-anchor="middle" fill="#fff">${primerosmuertos}</text>
                        <text x="${(primera - primerosmuertos) + primerosmuertos / 2}" y="38" font-size="5" dominant-baseline="middle" text-anchor="middle" fill="#333">MUEREN</text>`;

                    graficomuertos2.innerHTML =
                        `<rect x="0" y="0" width="${segunda - segundosmuertos}" height="25" fill="#FF6C47"></rect>
                        <text x="${(segunda - segundosmuertos) / 2}" y="15" font-size="12" dominant-baseline="middle" text-anchor="middle" fill="#fff">${segunda - segundosmuertos}</text>
                        <text x="${(segunda - segundosmuertos) / 2}" y="30" font-size="5" dominant-baseline="middle" text-anchor="middle" fill="#333">VIVEN</text>` +

                         `<rect x="${segunda - segundosmuertos}" y="0" width="${segundosmuertos}" height="25" fill="#F79E89"></rect>
                        <text x="${(segunda - segundosmuertos) + segundosmuertos / 2}" y="15" font-size="12" dominant-baseline="middle" text-anchor="middle" fill="#fff">${segundosmuertos}</text>
                        <text x="${(segunda - segundosmuertos) + segundosmuertos / 2}" y="30" font-size="5" dominant-baseline="middle" text-anchor="middle" fill="#333">MUEREN</text>`;

                    graficomuertos3.innerHTML =
                        `<rect x="0" y="0" width="${tercera - tercerosmuertos}" height="65" fill="#33211F"></rect>
                        <text x="${(tercera - tercerosmuertos) / 2}" y="36" font-size="28" dominant-baseline="middle" text-anchor="middle" fill="#fff">${tercera - tercerosmuertos}</text>
                        <text x="${(tercera - tercerosmuertos) / 2}" y="80" font-size="13" dominant-baseline="middle" text-anchor="middle" fill="#333">VIVEN</text>` +

                         `<rect x="${tercera - tercerosmuertos}" y="0" width="${tercerosmuertos}" height="65" fill="#826D6D"></rect>
                        <text x="${(tercera - tercerosmuertos) + tercerosmuertos / 2}" y="36" font-size="28" dominant-baseline="middle" text-anchor="middle" fill="#fff">${tercerosmuertos}</text>
                        <text x="${(tercera - tercerosmuertos) + tercerosmuertos / 2}" y="80" font-size="13" dominant-baseline="middle" text-anchor="middle" fill="#333">MUEREN</text>`;

                    }
            }); // fin de Papa.parse
