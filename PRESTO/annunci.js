fetch('./annunci.json')
  .then((response) => response.json())
  .then((data) => {

    data.sort((a, b) => a.price - b.price);

    let radiowrapper = document.querySelector('#radiowrapper');
    let cardwrapper = document.querySelector('#cardwrapper');

    function radiocreate() {
        let categories = data.map((annuncio) => annuncio.category);
        let uniquecategories = Array.from(new Set(categories));

        uniquecategories.forEach((category) => {
            let div = document.createElement('div');
            div.classList.add('form-check');
            div.innerHTML = `
             <input class="form-check-input" type="radio" name="radioDefault" id="${category}">
             <label class="form-check-label" for="${category}">
               ${category}
             </label>
            `;
            radiowrapper.appendChild(div);
        });
    }

    // Radio "Tutte le categorie"
    let allDiv = document.createElement('div');
    allDiv.classList.add('form-check');
    allDiv.innerHTML = `
        <input class="form-check-input" type="radio" name="radioDefault" id="all" checked>
        <label class="form-check-label" for="all">
          Tutte le categorie
        </label>
    `;
    radiowrapper.appendChild(allDiv);

    radiocreate();

    
    let radiobuttons = document.querySelectorAll('.form-check-input');

    function truncateword(stringa) {
        return stringa.length > 15 ? stringa.slice(0, 15) + '...' : stringa;
    }

    function showcards(arr = data) {
        cardwrapper.innerHTML = '';
        arr.forEach((annuncio, i) => {
            let div = document.createElement('div');
            div.classList.add('col-12', 'col-md-6', 'col-lg-4');

            div.innerHTML = ` 
              <div class="card-custom">
                <img src="https://picsum.photos/${300 + i}" alt="Immagine casuale" class="img-fluid img-card">
                <p class="h2 mt-2" title="${annuncio.name}">${truncateword(annuncio.name)}</p>
                <p class="h4">${annuncio.category}</p>
                <p class="lead">${annuncio.price} €</p>
              </div>
            `;
            cardwrapper.appendChild(div);
        });
    }

    showcards();

    // Filtro categoria
    function filterbycategory() {
        let categoria = Array.from(radiobuttons).find((button) => button.checked);
        if (!categoria) return data;

        let category = categoria.id;
        console.log(category);

        if (category !== 'all') {
            let filtered = data.filter((annuncio) => annuncio.category == category);
            return filtered;
        } else {
            return data;
        }
    }

    let priceinput = document.querySelector('#priceinput');
    let pricevalue = document.querySelector('#pricevalue');

    function setpriceinput() {
        let prices = data.map((annuncio) => +annuncio.price);
        prices.sort((a, b) => a - b);
        let maxprice = Math.ceil(prices.pop());
        console.log(maxprice);
        priceinput.max = maxprice;
        priceinput.value = maxprice;
        pricevalue.innerHTML = maxprice;
    }

    setpriceinput();

    let wordinput = document.querySelector('#wordinput');

    // Filtro globale
    function globalfilter() {
        let filteredCat = filterbycategory();
        let maxPrice = Number(priceinput.value);
        let filteredPrice = filteredCat.filter((annuncio) => +annuncio.price <= maxPrice);
        let parola = wordinput.value.toLowerCase();
        let filteredWord = filteredPrice.filter((annuncio) =>
            annuncio.name.toLowerCase().includes(parola)
        );
        showcards(filteredWord);
    }

    
    radiobuttons.forEach((button) => button.addEventListener('click', globalfilter));
    priceinput.addEventListener('input', () => {
        pricevalue.innerHTML = priceinput.value;
        globalfilter();
    });
    wordinput.addEventListener('input', globalfilter);

}); 
