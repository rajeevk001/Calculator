// const minusButton = document.querySelector("#minus");
// const addButton = document.querySelector("#add");
// const value = document.querySelector("#value");

// let count = 0;

// function renderCount() {
//   value.innerHTML = count;
// }

// function updateCount(by = 0) {
//   const newValue = count + by;
//   if (newValue < 0) {
//     return
//   }
//   count=newValue
// }

// minusButton.addEventListener("click", () => {
//   updateCount(-1)
//   renderCount();
// });


// addButton.addEventListener("click", () => {
//   updateCount(+1)
//   renderCount();
// });

const minusButton = document.querySelector("#minus");
const addButton = document.querySelector("#add");
const value = document.querySelector("#value")

let count = 0;

function renderCount() {
  value.innerHTML = count;
}
function updateCount(by = 0) {
  const newValue = count + by;
  if (newValue < 0) {
    return
  }
  count=newValue
}

minusButton.addEventListener("click", () => {
  updateCount(-1);
  renderCount();
});
addButton.addEventListener("click",()=> {
  updateCount(+1);
  renderCount();
})