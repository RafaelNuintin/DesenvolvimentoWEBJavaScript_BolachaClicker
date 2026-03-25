const body = document.querySelector("body");
let bolacha = document.getElementById("bolacha");
let contagem = 0;
let pontos = 1;
let contador = document.getElementById("contador");
const itens = document.getElementById("itens");

const acucar = document.getElementById("acucar");
let precoAcucar = 50;
let precoCookie = 100;
let precoRestaurante = 1000000;

contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;

function comerBolachas(){
    contagem += pontos;
    contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;
}

bolacha.onclick = () => comerBolachas();


let upgrades = `<li id="acucar" onclick="maisAcucar(this)">Mais açúcar (2x cookies): ${precoAcucar} Cookies</li><li id="cardapio" onclick="novoCookie(this)">Novo item do cardápio! (Cookies de Açúcar: x3 mais caro): ${precoCookie} Cookies</li><li id="restaurante" onclick="abrirRestaurante(this)">Abrir sua própria rede de comércio de cookies (x5 mais cookies): ${precoRestaurante} Cookies</li>`;

function abrirUpgrades(){
    if(itens.querySelector("li")){
        itens.innerHTML = ``;
    } else{
    itens.innerHTML = `<ul>${upgrades}</ul>`;
    }
}

document.getElementById("upgrades").onclick = () => abrirUpgrades();

function maisAcucar(upgrade){
    if(contagem >= precoAcucar){
        pontos = pontos * 2;
        contagem = contagem - precoAcucar;
        precoAcucar = precoAcucar * 4;
        upgrade.innerHTML = `Mais açúcar (2x cookies): ${precoAcucar} Cookies`;
        contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;
    }
}

let abriu = 0;
let intervaloId = 0;

function vendas(){
    contagem += pontos;
    contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;
}

function abrirRestaurante(restaurante){
    if(contagem >= precoRestaurante && abriu == 0){
        let cookeria = `<img id="cookeria" src="../Imagens/restaurante.png" width="700"/>`;
        let cookeriaNome = prompt("Insira o nome de sua rede de restaurantes de Cookies:");
        while(cookeriaNome.trim() === '' || cookeriaNome.trim() === null){
            prompt("Nome inválido! Insira outro nome:");
        }
        document.getElementById("estabelecimento").innerHTML = `<h2>Seu restaurante: ${cookeriaNome}</h2><figure>${cookeria}</figure>`;
        document.getElementById("restaurante").innerText = `Você abriu sua própria franquia!`;
        contagem -= precoRestaurante;
        contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;
        intervaloId = setInterval(vendas, 1000);
        pontos *= 5;
        abriu++;
    }
}

let cookie = 0;

function novoCookie(upgrade){
    switch (cookie){
    case 0:
        if(contagem >= precoCookie){
            contagem -= precoCookie;
            bolacha.innerHTML = `<img src="../Imagens/bolacha_acucar.PNG" width="200"/>`;
            pontos *= 3;
            contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;
            cookie++;
            precoCookie = 1500;
            document.getElementById("cardapio").innerText = `Novo item do cardápio! (Cookies de Chocolate Triplo: x3 mais caro): ${precoCookie} Cookies`;
        }
        break;
    case 1:
        if(contagem >= precoCookie){
            contagem -= precoCookie;
            bolacha.innerHTML = `<img src="../Imagens/cookie_chocolate.png" width="200"/>`;
            pontos *= 3;
            contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;
            cookie++;
            precoCookie = 20000;
            document.getElementById("cardapio").innerText = `Novo item do cardápio! (Cookies de Red Velvet: x3 mais caro): ${precoCookie} Cookies`;
        }
        break;
    case 2:
        if(contagem >= precoCookie){
            contagem -= precoCookie;
            bolacha.innerHTML = `<img src="../Imagens/cookie_red_velvet.png" width="200"/>`;
            pontos *= 3;
            contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;
            cookie++;
            precoCookie = 300000;
            document.getElementById("cardapio").innerText = `Novo item do cardápio! (Fusão:Cookies + Brownies = Brookies!!: x3 mais caro): ${precoCookie} Cookies`;
        }
        break;
    case 3:
        if(contagem >= precoCookie){
            contagem -= precoCookie;
            bolacha.innerHTML = `<img src="../Imagens/brookie.png" width="200"/>`;
            pontos *= 3;
            contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;
            cookie++;
            precoCookie = 5000000;
            document.getElementById("cardapio").innerText = `Novo item do cardápio! (Cookies Doge sabor WOOW!!: x5 mais caro): ${precoCookie} Cookies`;
        }
        break;
    case 4:
        if(contagem >= precoCookie){
            contagem -= precoCookie;
            bolacha.innerHTML = `<img src="../Imagens/cookie_doge.png" width="200"/>`;
            pontos *= 5;
            contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;
            cookie++;
            precoCookie = 75000000;
            document.getElementById("cardapio").innerText = `Novo item do cardápio! (Pop Tarts Nyan Caat!: x5 mais caro): ${precoCookie} Cookies`;
        }
        break;
    case 5:
        if(contagem >= precoCookie){
            contagem -= precoCookie;
            bolacha.innerHTML = `<img src="../Imagens/pop_tart_nyan_cat.png" width="200"/>`;
            pontos *= 5;
            contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;
            cookie++;
            precoCookie = 75000000;
            document.getElementById("cardapio").innerText = `Novo item do cardápio! (Cookie Transcendedor de Galáxias: x10 mais caro): ${precoCookie} Cookies`;
        }
        break;
    case 6:
        if(contagem >= precoCookie){
            contagem -= precoCookie;
            bolacha.innerHTML = `<img src="../Imagens/galaxy_cookie.png" width="200"/>`;
            pontos *= 10;
            contador.innerHTML = `<h2 id="cookies">Cookies ingeridos: ${contagem}</h2>`;
            cookie++;
            precoCookie = 75000000;
            document.getElementById("cardapio").innerText = `Seu menu enfim está completo! Parabéns por sua perseverança e determinação. ;)`;
        }
        break;
    }  
}