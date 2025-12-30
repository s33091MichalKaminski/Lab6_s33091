document.addEventListener("DOMContentLoaded", function () {
    // ZAD.1 auta
    const cars = [
        { rok: 2023, przebieg: 200000, cena_wyjsciowa: 9000,  cena_koncowa: 9000 },
        { rok: 2024, przebieg: 300000, cena_wyjsciowa: 40000, cena_koncowa: 40000 },
        { rok: 2024, przebieg: 200000, cena_wyjsciowa: 50000, cena_koncowa: 50000 },
        { rok: 2024, przebieg: 400000, cena_wyjsciowa: 86500, cena_koncowa: 86500 }
    ];

    cars.forEach(car => {
        car.cena_koncowa = policzCeneKoncowa(car);
    });

    const carsFiltered = cars.filter(car => car.cena_koncowa > 10000);

    renderCarsTable(carsFiltered);

    // ZAD.2 akordeon
    const students = [
        {
        imie: "Jan", nazwisko: "Kowalski",
        oceny: [
            {przedmiot:"WPR", wartosc:5},
            {przedmiot:"TIN", wartosc:3},
            {przedmiot:"POJ", wartosc:4}
            ]
        },
        {
        imie: "Anna", nazwisko: "Nowak",
        oceny: [
            {przedmiot:"WPR", wartosc:3},
            {przedmiot:"TIN", wartosc:5},
            {przedmiot:"POJ", wartosc:4}
            ]
        },
        {
        imie: "Jan", nazwisko: "Trzeci",
        oceny: [
            {przedmiot:"WPR", wartosc:5},
            {przedmiot:"TIN", wartosc:5},
            {przedmiot:"POJ", wartosc:2}
            ]
        }
    ];

    students.forEach(s => {
        s.srednia = policzSrednia(s.oceny);
    });

    renderStudentsAccordion(students);
    });

    function policzCeneKoncowa(car) {
    const aktualnyRok = new Date().getFullYear();
    const wiek = aktualnyRok - car.rok;

    let cena = car.cena_wyjsciowa;
    cena -= wiek * 1000;
    cena -= Math.floor(car.przebieg / 100000) * 10000;

    return cena;
    }

    function policzSrednia(oceny) {
    const suma = oceny.reduce((acc, o) => acc + o.wartosc, 0);
    return (suma / oceny.length).toFixed(2);
    }


    // TABELA AUTA
    function renderCarsTable(cars) {
    const carsContainer = document.getElementById("cars");
    carsContainer.innerHTML = "";

    const table = document.createElement("table");

    table.innerHTML = `
        <thead>
        <tr>
            <th>Rok</th>
            <th>Przebieg</th>
            <th>Cena wyjściowa</th>
            <th>Cena końcowa</th>
        </tr>
        </thead>
    `;

    const tbody = document.createElement("tbody");

    cars.forEach(car => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
        <td>${car.rok}</td>
        <td>${car.przebieg}</td>
        <td>${car.cena_wyjsciowa}</td>
        <td>${car.cena_koncowa}</td>
        `;
        tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    carsContainer.appendChild(table);
    }


    // AKORDEON
    function renderStudentsAccordion(list) {
    const studentsContainer = document.getElementById("students");
    studentsContainer.innerHTML = "";

    list.forEach(st => {
        const box = document.createElement("div");
        box.className = "student"; 

        const header = document.createElement("div");
        header.className = "header";
        header.textContent = `${st.imie} ${st.nazwisko}`;

        const content = document.createElement("div");
        content.className = "content";

        const ul = document.createElement("ul");
        st.oceny.forEach(o => {
        const li = document.createElement("li");
        li.textContent = `${o.przedmiot}: ${o.wartosc}`;
        ul.appendChild(li);
        });

        const avg = document.createElement("div");
        avg.className = "avg";
        avg.textContent = `Średnia: ${st.srednia}`;

        content.appendChild(ul);
        content.appendChild(avg);

        header.addEventListener("click", function () {
        box.classList.toggle("open"); 
        });

        box.appendChild(header);
        box.appendChild(content);
        studentsContainer.appendChild(box);
    });
}
