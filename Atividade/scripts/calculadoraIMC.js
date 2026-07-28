
        function CalcularIMC(){

            //Entrada
            const DigiteoSeuPesoCorporal= document.getElementById("peso").value;
            const DigiteaSuaAltura= document.getElementById("metros").value;

            //Processamento
            const IMC = 
                Number(DigiteoSeuPesoCorporal) / (Number(DigiteaSuaAltura)**2);

                let Resposta;
                
            if (IMC < 18.5) {
            Resposta = "Você está Abaixo do Peso!";
            }
            else if (IMC < 25) {
            Resposta = "Você Está Com o Peso Considerado Na Média!";
            }
            else if (IMC < 30) {
            Resposta = "Você Está Com Sobrepeso!";
            }
            else {
            Resposta = "Você está Sofrendo de Obesidade!";
            }

            console.log(IMC);
            console.log(Resposta);
            
            //Saída
            document.getElementById("Resultado").textContent =
            "Resultado do seu IMC: " + IMC.toFixed(2);

            document.getElementById("Resposta").textContent =
            "Classificação: " + Resposta;
        }
