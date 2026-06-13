const box = document.querySelector(".box");
const btn = document.querySelector(".btn");

//function for submit button
function submitHandler() {

    event.preventDefault();

    const pts = Number(document.querySelector(".pts").value);
    const FgMade = Number(document.querySelector(".FgMade").value);
    const FgAttempt = Number(document.querySelector(".FgAttempt").value);
    const threePoint = Number(document.querySelector(".threePoint").value);
    const FtMade = Number(document.querySelector(".FtMade").value);
    const FtAttempt = Number(document.querySelector(".FtAttempt").value);
    const reb = Number(document.querySelector(".reb").value);
    const ast = Number(document.querySelector(".ast").value);
    const stl = Number(document.querySelector(".stl").value);
    const blk = Number(document.querySelector(".blk").value);
    const to = Number(document.querySelector(".to").value);
    const min = Number(document.querySelector(".min").value);


    if (pts < 0 || FgMade < 0 || FgAttempt < 0 || threePoint < 0 || FtMade < 0 || FtAttempt < 0 || reb < 0 || ast < 0 || stl < 0 || blk < 0 || to < 0 || min < 0) {
        alert("You must enter an integer.");
        return;
    }
    //clculate eff
    let eff = pts + reb + ast + stl + blk - (FgAttempt - FgMade) - (FtAttempt - FtMade) - to;

    //claculate per
    let per = eff / min * 15;

    //calculate ts
    let ts = pts / (2 * (FgAttempt + 0.44 * FtAttempt)) * 100;

    //calculate efg
    let efg = FgAttempt != 0 ? (FgMade + 0.5 * threePoint) / FgAttempt * 100 : 0;

    //calculate ast/to
    let ast_to = to != 0 ? ast / to : ast;

    const code = `
        <h1 class="h1">basketbalStatistics</h1>
        <p>EFF : ${eff}</p>
        <p>PER : ${per}</p>
        <p>TS% : ${ts}%</p>
        <p>eFG% : ${efg}%</p>
        <p>AST/TO : ${ast_to}</p>
    `;
    box.innerHTML = code;
    fetch("http://127.0.0.1:5000/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            eff: eff,
            per: per,
            ts: ts,
            efg: efg,
            ast_to: ast_to,
            pts: pts,
            ast: ast,
            reb: reb,
            stl: stl,
            blk: blk,
            fg: (FgMade / FgAttempt) * 100,
            ft: (FtMade / FtAttempt) * 100
        })
    })
        .then(res => res.json())
        .then(data => {
            console.log(data);
        });
    fetch("http://127.0.0.1:5000/users")
        .then(res2 => res2.json())
        .then(data2 => {
            let day = 1;
            box.insertAdjacentHTML("beforeend", `<h1 class="h1">Statics</h1>`)
            data2.forEach(element => {

                box.insertAdjacentHTML("beforeend", `
<div class="box2">
    <pre>

day ${day}

PTS : ${element["pts"]}
AST : ${element["ast"]}
REB : ${element["reb"]}
STL : ${element["stl"]}
BLK : ${element["blk"]}
FG% : ${element["fg"]}%
FT% : ${element["ft"]}%
EFF : ${element["eff"]}
PER : ${element["per"]}
TS% : ${element["ts"]}%
eFG% : ${element["efg"]}%
AST/TO : ${element["ast_to"]}
    </pre>
</div>
`);
                day += 1
            });
        });
}

btn.addEventListener("click", submitHandler)

