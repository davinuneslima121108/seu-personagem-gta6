let nome = document.querySelector(".nome")
let personagem = document.querySelector(".personagem")

function mudarPersonagem(nomePersonagem, imgPersonagem, cor) {
    nome.innerHTML = nomePersonagem
    personagem.src = imgPersonagem
    nome.style.color = cor

}

function lerFoto(foto) {

    // onchange() = quando mudar algo, faça algo
    // onclick() = quando clicar em algo, faça algo
    // onload() = quando carregar algo, faça algo
    // toda vez que eu tenho que ir no SERVIDOR - ASYNC / AWAIT 


    let leitor = new FileReader() //FileReader = Leitor de arquivos
    leitor.readAsDataURL(foto.files[0]) //readAsDaraURL = fiz a leitura da foto, e transformei em URL (link)

    leitor.onload = async function () {

        let desenho = await puter.ai.txt2img("Transforme a pessoa desta foto em um personagem de videogame: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido. Fundo totalmente transparente: sem cenário, sem chão e sem sombra.",
            {
                model: "replicate:openai/gpt-image-2.5-flare",
                provider: "openai",
                input_image: leitor.result,
                quality: "medium",
                providorOptions: { backgrond: "transparent" }
            })

        mudarPersonagem("Davi", desenho, 'rgba(255, 0, 0, 0.4)')
    }
}