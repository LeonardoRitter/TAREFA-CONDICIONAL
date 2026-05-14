function calcularBonus() {

            let salario = 1200;
            let tarefas =
                Number(document.getElementById("tarefas").value);
            let bonus = 0;

            if (tarefas > 10) {

                bonus = salario * 0.30;

            } else if (tarefas > 5) { 

                bonus = 100;
            }

            let total = salario + bonus;

            document.getElementById("resultado").innerHTML =
                "Salário: R$" + salario +
                "<br>Bônus: R$" + bonus +
                "<br>Total: R$" + total;
        }