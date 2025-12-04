function oculto(){
    let Title;
    let Text;
    let Autor;
    const password = "cb14";
    let PassswordUser = prompt("Ingrese la contraseña para entrar al modificador");
        if(PassswordUser !== password){
            alert("Error.")
            return;
        }
    let RN = parseInt(prompt("¿Qué noticia reemplazar?"));
    Title = prompt("Ingresa el título de la nota.");
    Text = prompt("Ingresa el cuerpo de la noticia.");
    Autor = prompt("Ingresa el autor de la noticia.");
    im = prompt("Ingresa el URL de tu imagen");
    const imagen1 = document.createElement('img');
    const imagen2 = document.createElement('img');
    const imagen3 = document.createElement('img');
    const imagen4 = document.createElement('img');
    const imagen5 = document.createElement('img');
    const imagen6 = document.createElement('img');
    switch (RN){
        case 1:
            document.getElementById("In1").textContent = Title;
            document.getElementById("txt1").textContent = Text;
            document.getElementById("autor1").textContent = Autor;
            const container1 = document.querySelector('.img1')
            container1.innerHTML = "";
            imagen1.src = im;
            container1.appendChild(imagen1);
            break;
        case 2:
            document.getElementById("In2").textContent = Title;
            document.getElementById("txt2").textContent = Text;
            document.getElementById("autor2").textContent = Autor;
            const container2 = document.querySelector('.img2');
            container2.innerHTML = "";
            imagen2.src = im;
            imagen2.style.opacity = "0.5";
            imagen2.width = 600; 
            imagen2.height = 310;
            container2.appendChild(imagen2);
            break;
        case 3:
            document.getElementById("In3").textContent = Title;
            document.getElementById("txt3").textContent = Text;
            document.getElementById("autor3").textContent = Autor;
            const container3 = document.querySelector('.img3');
            container3.innerHTML = "";
            imagen3.src = im;
            imagen3.style.opacity = "0.5";
            imagen3.width = 600; 
            imagen3.height = 310;
            container3.appendChild(imagen3);
            break;
        case 4:
            document.getElementById("In4").textContent = Title;
            document.getElementById("txt4").textContent = Text;
            document.getElementById("autor4").textContent = Autor;
            const container4 = document.querySelector('.img4');
            container4.innerHTML = "";
            imagen4.src = im;
            imagen4.style.opacity = "0.5";
            imagen4.width = 600; 
            imagen4.height = 310;
            container4.appendChild(imagen4);
            break;
        case 5:
            document.getElementById("In5").textContent = Title;
            document.getElementById("txt5").textContent = Text;
            document.getElementById("autor5").textContent = Autor;
            const container5 = document.querySelector('.img5');
            container5.innerHTML = "";
            imagen5.src = im;
            imagen5.style.opacity = "0.5";
            imagen5.width = 600; 
            imagen5.height = 310;
            container5.appendChild(imagen5);
            break;
        case 6:
            document.getElementById("In6").textContent = Title;
            document.getElementById("txt6").textContent = Text;
            document.getElementById("autor6").textContent = Autor;
            const container6 = document.querySelector('.img6');
            container6.innerHTML = "";
            imagen6.src = im;
            imagen6.style.opacity = "0.5";
            imagen6.width = 600; 
            imagen6.height = 310;
            container6.appendChild(imagen6);
            break;
    }
}

