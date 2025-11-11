const generate = document.querySelector("#generate");
const number = document.querySelector("#number");
 let prevNumber = null;
   let newNumber = 0;

function RandomNumber(){
   
      prevNumber= newNumber;
    newNumber = Math.floor(Math.random() * 999) ;
    number.innerHTML = newNumber ;


    // console.log(newNumber , prevNumber)


 if (prevNumber === null) {
    number.innerHTML = newNumber;
    return;
  }

  const prevStr = prevNumber.toString();
  const newStr = newNumber.toString();
// console.log(prevStr , newStr)
 
  let diffIndex = -1;
  for (let i = 0; i < newStr.length; i++) {
    if (newStr[i] !== prevStr[i]) {
      diffIndex = i;
      break;
    }
  }


  if (diffIndex === -1) {
    number.innerHTML = newStr;
    return;
  }


  const samePart = newStr.slice(0, diffIndex);
  const changedPart = newStr.slice(diffIndex);
  console.log(samePart , changedPart)

  const color = newNumber > prevNumber ? "red" : "blue";

  number.innerHTML = `${samePart}<span style="color:${color};">${changedPart}</span>`;
}


generate.addEventListener("click", RandomNumber);

reset.addEventListener("click", () => {
  prevNumber = null;
  newNumber = 0;
  number.innerHTML = "0";
});