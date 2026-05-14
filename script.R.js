const USUARIO_CORRETO = "LEONARDO";
        const SENHA_CORRETA = "159357";
        const MAX_TENTATIVAS = 3;

        let tentativas = 0;
        let bloqueado = false;

        function tentarLogin() {
            if (bloqueado) return;

            const usuario = document.getElementById("usuario").value.trim();
            const senha = document.getElementById("senha").value.trim();

            for (let i = 0; i < 1; i++) {

                if (usuario === USUARIO_CORRETO && senha === SENHA_CORRETA) {
                    document.getElementById("sucesso-msg").style.display = "block";
                    document.getElementById("erro-msg").style.display = "none";
                    tentativas = 0;
                    return;
                }

                tentativas++;

                if (tentativas >= MAX_TENTATIVAS) {
                    ativarBloqueio();
                    return;
                }

                const restam = MAX_TENTATIVAS - tentativas;
                document.getElementById("erro-msg").style.display = "block";
                document.getElementById("sucesso-msg").style.display = "none";
                document.getElementById("tentativas-msg").textContent =
                    `Tentativa ${tentativas} de ${MAX_TENTATIVAS}. Restam ${restam}.`;
            }
        }

        function ativarBloqueio() {
            bloqueado = true;

            document.getElementById("usuario").disabled = true;
            document.getElementById("senha").disabled = true;
            document.getElementById("btn-login").disabled = true;
            document.getElementById("bloqueio-box").style.display = "block";


            const timer = setInterval(() => {
                segundos--;
                document.getElementById("contador").textContent = segundos;

                if (segundos <= 0) {
                    clearInterval(timer);
                    desbloquear();
                }
            }, 1000);
        }

        function desbloquear() {
            bloqueado = false;
            tentativas = 0;

            document.getElementById("usuario").disabled = false;
            document.getElementById("senha").disabled = false;
            document.getElementById("btn-login").disabled = false;
            document.getElementById("bloqueio-box").style.display = "none";
        }