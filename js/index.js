var markName = document.getElementById("markName");
var markURL = document.getElementById("markURL");
var tHead = document.getElementById("thead");
var tBody = document.getElementById("tbody");
var bMarks = [];

function createMark() {
  var mark = {
    m_name: markName.value,
    m_url: markURL.value,
  };
  if (markName.value === "" || markURL.value === "") {
    window.alert("Please fill out both fields");
  } else if (markName.value.length <= 3) {
    window.alert("Site Name should be 3+ characters");
  } else if (!mark.m_url.startsWith("https://")) {
    window.alert("Site URL should start with https://");
  } else {
    for (var i = 0; i < bMarks.length; i++) {
      if (bMarks[i].m_name === mark.m_name) {
        window.alert("This Site Name already exists!");
        return;
      }
    }
    bMarks.push(mark);
    localStorage.setItem("bookMarks", JSON.stringify(bMarks));
    clearInputs();
    displayMarks();
  }
}

if (localStorage.getItem("bookMarks")) {
  bMarks = JSON.parse(localStorage.getItem("bookMarks"));
  displayMarks();
}

function clearInputs() {
  markName.value = "";
  markURL.value = "";
}

function displayMarks() {
  var box = "";
  for (var i = 0; i < bMarks.length; i++) {
    box += `
            <tr>
                <th class="py-3">${i + 1}</th>
                <td class="py-3">${bMarks[i].m_name}</td>
                <td><a class="btn text-white visitor" href="${
                  bMarks[i].m_url
                }" target="_blank"><i class="fa-solid fa-arrow-up-right-from-square"></i> Visit</a></td>
                <td><button class="btn btn-danger" onclick="deleteMark(${i})"><i class="fa-solid fa-trash"></i> Delete</button></td>
            </tr>
        `;
  }
  tBody.innerHTML = box;
  showThead();
}

function showThead() {
  if (bMarks.length === 0) {
    tHead.style.display = "none";
  } else {
    tHead.style.display = "";
  }
}

function deleteMark(markIndex) {
  bMarks.splice(markIndex, 1);
  localStorage.setItem("bookMarks", JSON.stringify(bMarks));
  displayMarks();
}
