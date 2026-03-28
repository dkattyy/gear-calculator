function calculate() {
    let target = parseFloat(document.getElementById("target").value);

    if (isNaN(target)) {
        alert("Unesi validan broj!");
        return;
    }

    // generisanje zupčanika
    let gears = [];
    for (let i = 20; i <= 100; i++) {
        gears.push(i);
    }

    let results = [];
    let seen = new Set();

    // funkcija koja drži samo TOP 10
    function insertTop(results, item, limit = 10) {
        results.push(item);
        results.sort((a, b) => a.error - b.error);
        if (results.length > limit) {
            results.pop();
        }
    }

    // OPTIMIZOVANI ALGORITAM
    for (let B of gears) {
        for (let D of gears) {

            let targetProduct = target * B * D;

            for (let A of gears) {

                let C_ideal = targetProduct / A;

                let C1 = Math.floor(C_ideal);
                let C2 = Math.ceil(C_ideal);

                for (let C of [C1, C2]) {

                    if (C < 20 || C > 100) continue;

                    let value = (A / B) * (C / D);
                    let error = Math.abs(value - target);

                    // ključ za kombinaciju
                    // sortiraj A i C da uklonimo simetrične duplikate
                    let a1 = Math.min(A, C);
                    let c1 = Math.max(A, C);

                    // ključ
                    let key = `${a1}-${B}-${c1}-${D}`;

                    let ratioKey = value.toFixed(6); // ili 7

                    if (!seen.has(key) && !seen.has(ratioKey)) {
                        seen.add(key);
                        seen.add(ratioKey);
                        insertTop(results, { A, B, C, D, value, error });
                    }

                }
            }
        }
    }

    // najbolje rešenje
    let best = results[0];
    let top10 = results;

    // preciznost
    let precision = 0;
    for (let i = 7; i >= 1; i--) {
        if (best.error < Math.pow(10, -i)) {
            precision = i;
            break;
        }
    }

    let prikazVrednosti = precision > 0
        ? best.value.toFixed(precision)
        : best.value;

    // tabela
    let tableRows = "";

    top10.forEach((r, index) => {
        tableRows += `
            <tr>
                <td>${index + 1}</td>
                <td>${r.A}</td>
                <td>${r.B}</td>
                <td>${r.C}</td>
                <td>${r.D}</td>
                <td>${r.value.toFixed(6)}</td>
                <td>${r.error.toExponential(2)}</td>
            </tr>
        `;
    });

    // prikaz
    document.getElementById("result").innerHTML = `
        <b>Top 10 rešenja:</b>

        <table class="result-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>A</th>
                    <th>B</th>
                    <th>C</th>
                    <th>D</th>
                    <th>Vrednost</th>
                    <th>Greška</th>
                </tr>
            </thead>
            <tbody>
                ${tableRows}
            </tbody>
        </table>
    `;
}


// <b>Najbolje rešenje:</b><br><br>

// <div class="gear-row">
//     <div class="gear">A<br><span>${best.A}</span></div>
//     <div class="gear">B<br><span>${best.B}</span></div>
//     <div class="gear">C<br><span>${best.C}</span></div>
//     <div class="gear">D<br><span>${best.D}</span></div>
// </div>

// <br>

// <b>Rezultat:</b><br>
// ${prikazVrednosti} <br>
// (tačna vrednost: ${best.value}) <br><br>

// <b>Greška:</b> ${best.error.toExponential(3)} <br>
// <b>Preciznost:</b> ${precision} decimala <br><br>
