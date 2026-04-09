console.log("Hello DS4TGR8");

const viz = document.getElementById("tableauViz");

let workbook;
let vizActiveSheet;
let dashboard;
let listSheets;

// here we will log information about the viz

function logWorkbookInformation() {
  workbook = viz.workbook;
  console.log(`The workbook name is ${workbook.name}`);

  let sheets = workbook.publishedSheetsInfo;
  sheets.forEach((element) => {
    index = element.index;
    console.log(`the sheet with index ${index} is ${element.name}`);
  });

  vizActiveSheet = workbook.activeSheet;
  console.log(`the active sheet is ${vizActiveSheet.name}`);

  listSheets = vizActiveSheet.worksheets;
  listSheets.forEach((dog) => {
    index = dog.index;
    worksheetName = dog.name;
    console.log(`The worksheet with index ${index} is ${worksheetName}`);
  });
}

// event listener to run code after the tableau dashboard is ready

viz.addEventListener("firstinteractive", logWorkbookInformation);

const omwButton = document.getElementById("omw");
const clearButton = document.getElementById("clear");
const undoButton = document.getElementById("undo");

function omwFunction() {
  console.log(omwButton.value);

  // apply the filters
  listSheets.forEach((cat) => {
    cat.applyFilterAsync("State", ["Washington", "Oregon"], "replace");
  });
}

function clearFunction() {
  console.log(clearButton.value);

  //remove any filters
  listSheets.forEach((par) => {
    par.clearFilterAsyn("State");
  });
}

function undoFunction() {
  viz.undoAsync();
}

omwButton.addEventListener("click", omwFunction);
clearButton.addEventListener("click", clearFunction);
undoButton.addEventListener("click", clearFunction);
