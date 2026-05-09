//create a first table
table_create(10);
//this is the function table creator
function table_create(table_max) {
    let table;
    let max = table_max;
    //createing the table
    table = "<table>";
    for (let j = -1; j <= max; j++) {
        //createing the row
        table += "<tr>";
        if (j == -1) {
            //adding the x call
            table += "<td class='x'>";
            table += "x";
            table += "</td>";
        } else {
            //adding the first-col
            table += "<td class='first-col'>";
            table += j;
            table += "</td>";
        }
        //adding the numberd coll
        for (let i = 0; i <= max; i++) {
            if (j == -1) {
                //adding the first-row
                table += "<td class='first-row'>";
                table += i;
                table += "</td>";

            } else if (i == j) {
                //adding the diagonal cell
                table += "<td class='squre'>";
                table += i * j;
                table += "</td>";

            }
            else { //adding the normal cell
                table += "<td>";
                table += i * j;
                table += "</td>";
            }

        }
        //closing the row
        table += "</tr>";
    }
    //closing the table
    table += "</table>";
    //adding the created table into the html document
    document.getElementById("table").innerHTML = table;
    //PLaying the Sfx
    sfx();
}

//cotroller
function update_value(value) {
    //updating the selected value
    document.getElementById("selectedvalue").innerHTML =
        "Selected value: " + value
    //creating the new table
    table_create(value);
}

//this is the function sfx
function sfx() {
    const sfx = document.getElementById("sfx");
    sfx.currenttime = 0;
    sfx.play();
}
