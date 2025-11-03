// function myFunction() {
//  let input = document.getElementById("myInput");
//  let filter = input.value.toUpperCase();
//  let table = document.getElementById("myTable");
//  let tr = table.getElementsByTagName("tr");
//   for (i = 0; i < tr.length; i++) {
//     td = tr[i].getElementsByTagName("td")[0];
//     if (td) {
//       txtValue = td.textContent || td.innerText;
//       if (txtValue.toUpperCase().indexOf(filter) > -1) {
//         tr[i].style.display = "";
//       } else {
//         tr[i].style.display = "none";
//       }
//     }       
//   }
// }


function myFunction() {
  let input = document.getElementById("myInput");
  let filter = input.value.toUpperCase();
  let table = document.getElementById("myTable");
  let tr = table.getElementsByTagName("tr");

  for (let i = 0; i < tr.length; i++) {
    // city name (1st column)
    let tdCity = tr[i].getElementsByTagName("td")[0];
    // country name (2nd column)
    let tdCountry = tr[i].getElementsByTagName("td")[1];

    if (tdCity || tdCountry) {
      let txtCity = tdCity ? tdCity.textContent || tdCity.innerText : "";
      let txtCountry = tdCountry ? tdCountry.textContent || tdCountry.innerText : "";

      // match filter with either city OR country
      if (
        txtCity.toUpperCase().indexOf(filter) > -1 ||
        txtCountry.toUpperCase().indexOf(filter) > -1
      ) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
}
