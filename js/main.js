let siteName = document.getElementById("bookmarkName");
let siteURL = document.getElementById("bookmarkURL");
let submit = document.getElementById("submitBtn");
let boxInfo = document.querySelector(".box-info");
let closeBtn = document.getElementById("closeBtn");

// data array
let datapro;
if (localStorage.product != null) {
  datapro = JSON.parse(localStorage.product);
} else {
  datapro = [];
}

//  validate site name (at least 3 letters/numbers)
function validateName(name) {
  let nameRegex = /^[A-Za-z0-9]{3,}$/;
  return nameRegex.test(name);
}

//  validate URL (must end with . and at least 2 letters)
function validateURL(url) {
  let urlRegex = /^(https?:\/\/)?([\w\-]+\.)+[\w\-]{2,}$/;
  return urlRegex.test(url);
}

//  live validation while typing
siteName.addEventListener("input", function () {
  if (validateName(siteName.value.trim())) {
    siteName.classList.add("is-valid");
    siteName.classList.remove("is-invalid");
  } else {
    siteName.classList.add("is-invalid");
    siteName.classList.remove("is-valid");
  }
});

siteURL.addEventListener("input", function () {
  if (validateURL(siteURL.value.trim())) {
    siteURL.classList.add("is-valid");
    siteURL.classList.remove("is-invalid");
  } else {
    siteURL.classList.add("is-invalid");
    siteURL.classList.remove("is-valid");
  }
});

//  on submit
submit.onclick = function () {
  let nameValue = siteName.value.trim();
  let urlValue = siteURL.value.trim();

  let isNameValid = validateName(nameValue);
  let isURLValid = validateURL(urlValue);

  // update input colors before submit
  siteName.classList.toggle("is-valid", isNameValid);
  siteName.classList.toggle("is-invalid", !isNameValid);
  siteURL.classList.toggle("is-valid", isURLValid);
  siteURL.classList.toggle("is-invalid", !isURLValid);

  if (isNameValid && isURLValid) {
    let newPro = {
      siteName: nameValue,
      siteURL: urlValue,
    };

    datapro.push(newPro);
    localStorage.setItem("product", JSON.stringify(datapro));
    clearData();
    showData();
  } else {
    // show warning box
    boxInfo.classList.remove("d-none");
    boxInfo.classList.add("d-flex");
  }
};

//  clear inputs
function clearData() {
  siteName.value = "";
  siteURL.value = "";
  siteName.classList.remove("is-valid", "is-invalid");
  siteURL.classList.remove("is-valid", "is-invalid");
}

//  show table data
function showData() {
  let table = "";
  for (let i = 0; i < datapro.length; i++) {
    table += `
      <tr>
        <td>${i + 1}</td>
        <td>${datapro[i].siteName}</td>
        <td>
          <button class="btn btn-visit" onclick="visitSite(${i})">
            <i class="fa-solid fa-eye pe-2"></i>
            Visit
          </button>
        </td>
        <td>
          <button onclick="deletData(${i})" class="btn btn-delete pe-2">
            <i class="fa-solid fa-trash-can"></i>
            Delete
          </button>
        </td>
      </tr>
    `;
  }
  document.getElementById("tableContent").innerHTML = table;
}
showData();

//  delete data
function deletData(i) {
  datapro.splice(i, 1);
  localStorage.product = JSON.stringify(datapro);
  showData();
}

//  visit site
function visitSite(index) {
  let url = datapro[index].siteURL;

  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }
  window.open(url, "_blank");
}

//  close alert box
closeBtn.addEventListener("click", function () {
  boxInfo.classList.add("d-none");
  boxInfo.classList.remove("d-flex");
});
