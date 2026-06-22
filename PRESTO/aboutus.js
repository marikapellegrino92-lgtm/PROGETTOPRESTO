let opener = document.querySelector('.opener');
let circle = document.querySelector('.circle');

let teachers = [
    {nome: 'andrea' , description: 'docente frontand di hackademy 69', url: './mediap/andrea-mininni.png'},
        {nome: 'giancarlo' , description: 'docente frontand di hackademy 69', url: './mediap/gaincarlo.png'},
            {nome: 'angela' , description: 'docente frontand di hackademy 69', url: './mediap/angela_aruanno.png'},
                {nome: 'marco' , description: 'docente frontand di hackademy 69', url: './mediap/Marco_dentamaro.png'},
 ];

 teachers.forEach( (docente)=> {
    let div = document.createElement('div');
    div.classList.add('moved');
    div.style.backgroundImage = `url(${docente.url})`;
    circle.appendChild(div);
 });

let movedDivs = document.querySelectorAll('.moved');

let check = false;
let flipCard = document.querySelector('.flip-card');
opener.addEventListener('click', () => {

    if (check == false) {

        opener.style.transform = 'rotate(45deg)';

        movedDivs.forEach((moved, i) => {
            let angle = (360 * i) / movedDivs.length;
            moved.style.transform = `rotate(${angle}deg) translate(150px) rotate(-${angle}deg)`;
        });

        check = true;

    } else {
          check = false;
        opener.style.transform = 'rotate(0deg)';

        movedDivs.forEach((moved) => {
            moved.style.transform = `translate(0)`;
        });

       flipCard.classList.add('d-none');
    }

});

let innerFace = document.querySelector('.inner-face');
let cardName = document.querySelector('#cardName');
let cardDescription = document.querySelector('#cardDescription');


movedDivs.forEach((moved, i) => {
    moved.addEventListener('click', () => {
        flipCard.classList.remove('d-none');
        let docente = teachers[i];
        innerFace.style.backgroundImage = `url(${docente.url})`;
        cardName.innerHTML = docente.nome;
         cardDescription.innerHTML = docente.description;
    });
});




