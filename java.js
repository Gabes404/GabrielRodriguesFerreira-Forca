let listapalavra =["Galinha","Peru","Vaca","Orca","Onça","Avestruz","Boi","Pelicano","Cachorro","Gato","Rinoceronte","Hipopotamo","Coelho","Passaro","Cavalo"];
let tentativasRestantes = 6;
let codigoOculto =[];

let selecionador =  Math.floor(Math.random() * listapalavra.length)
let codigoSecreto =listapalavra[selecionador]

for (let i = 0; i < codigoSecreto.length; i++){
    codigoOculto.push("*");
}

let codigo = document.querySelector("#codigo");
codigo.innerHTML = codigoOculto.join(" ");

let telaTentativas = document.querySelector("#tentativas");
let telaDescartados = document.querySelector("#descartados");
let campoDigito = document.querySelector("#campo-digito");
let btnTestar =document.querySelector("#btn-testar");
let statusMensagem = document.querySelector("#status")
let btnReiniciar = document.querySelector("#btn-reiniciar");

btnTestar.addEventListener("click", testarCodigo);
btnReiniciar.addEventListener("click", reiniciarJogo);

function testarCodigo(){
    let digito = campoDigito.value;
    campoDigito.value = "";
    campoDigito.focus();
    if (digito ==""){
        return;
    }
    let encontrou = false;
    for (let i = 0; i < codigoSecreto.length; i++){
        if(codigoSecreto[i] == digito){
            codigoOculto[i] = digito;
            encontrou = true;
        }
    }
    if(encontrou){
        codigo.innerHTML = codigoOculto.join(" ");
    }else{
        tentativasRestantes--;
        telaTentativas.innerHTML = tentativasRestantes;
        telaDescartados.innerHTML+= `${digito}`;

        let parte = document.querySelector(`#parte-${6 - tentativasRestantes}`);
        if(parte) parte.style.display = "block";
    }

    if(tentativasRestantes == 0){
        statusMensagem.innerHTML = `<p style="color: red;"<strong>FALECEU</strong></p>`;
        btnTestar.disabled = true;
        campoDigito.disabled = true;

    }else if (!codigoOculto.includes("*")){
        statusMensagem.innerHTML = `<p style="color: green;"><strong>PARABENS</strong></p>`;
        btnTestar.disabled = true;
        campoDigito.disabled = true;

    }
}

function reiniciarJogo(){
    tentativasRestantes = 6;
    codigoOculto = [];
    
    selecionador = Math.floor(Math.random() * listapalavra.length);
    codigoSecreto = listapalavra[selecionador];
    
    for (let i = 0; i < codigoSecreto.length; i++){
        codigoOculto.push("*");
    }
    
    codigo.innerHTML = codigoOculto.join(" ");
    telaTentativas.innerHTML = tentativasRestantes;
    telaDescartados.innerHTML = "";
    statusMensagem.innerHTML = "";
    campoDigito.value = "";
    
    btnTestar.disabled = false;
    campoDigito.disabled = false;
    campoDigito.focus();
    
    for (let i = 1; i <= 6; i++){
        let parte = document.querySelector(`#parte-${i}`);
        if(parte) parte.style.display = "none";
    }
}