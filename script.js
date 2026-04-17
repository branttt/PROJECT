const inputDiv = document.getElementById("inputs");
const output = document.getElementById("output");

document.getElementById("menu").addEventListener("change", generateInputs);

function val(id) {
  return document.getElementById(id)?.value;
}

function generateInputs() {
  const choice = document.getElementById("menu").value;
  inputDiv.innerHTML = "";

  function add(id, ph) {
    inputDiv.innerHTML += `<input id="${id}" placeholder="${ph}">`;
  }

  if (choice == 1) { add("a","A"); add("b","B"); }
  else if (choice == 2) { add("c","Celsius"); }
  else if (choice == 3) { add("a","Side A"); add("b","Side B"); }
  else if (choice == 4) { add("b","Base"); add("h","Height"); }
  else if (choice == 5 || choice == 6) { add("a","A"); add("b","B"); }
  else if (choice == 7) { add("type","1=Circle 2=Rect"); }
  else if (choice == 9 || choice == 11 || choice == 12) { add("n","N"); }
  else if (choice == 15) { add("x","x"); }
  else if (choice == 16 || choice == 17) { add("r","Radius/Side"); }
  else if (choice == 18) { add("arr","Comma numbers"); }
  else if (choice == 19) { add("arr","10 numbers comma separated"); }

  // ✅ MATRIX INPUTS
  else if (choice == 20) {
    inputDiv.innerHTML = `
      <h3>Matrix A</h3>
      <input id="a11" placeholder="A11">
      <input id="a12" placeholder="A12">
      <input id="a21" placeholder="A21">
      <input id="a22" placeholder="A22">

      <h3>Matrix B</h3>
      <input id="b11" placeholder="B11">
      <input id="b12" placeholder="B12">
      <input id="b21" placeholder="B21">
      <input id="b22" placeholder="B22">
    `;
  }
}

function calculate() {
  const choice = document.getElementById("menu").value;
  let result = "";

  switch(choice) {

    case "1":
      let a = +val("a"), b = +val("b");
      result = `Sum: ${a+b}\nDiff: ${a-b}\nProd: ${a*b}`;
      break;

    case "2":
      result = (val("c")*9/5+32);
      break;

    case "3":
      result = Math.sqrt(val("a")**2 + val("b")**2);
      break;

    case "4":
      result = 0.5 * val("b") * val("h");
      break;

    case "5":
      result = (val("a")>10 && val("b")>10) ? "Both >10" : "Not both >10";
      break;

    case "6":
      result = Math.max(val("a"), val("b"));
      break;

    case "7":
      result = val("type")==1
        ? Math.PI * val("r")**2
        : val("l") * val("w");
      break;

    case "8":
      result = 5050;
      break;

    case "9":
      let s = 0;
      for(let i=1;i<=val("n");i++) s+=1/i;
      result = s;
      break;

    case "10":
      for(let i=0;i<=25;i++){
        result += `${i} ${i*i} ${Math.sqrt(i)} ${i**4}\n`;
      }
      break;

    case "11":
      let ss=0;
      for(let i=1;i<=val("n");i++) ss+=i*i;
      result = ss;
      break;

    case "12":
      let f=1;
      for(let i=1;i<=val("n");i++) f*=i;
      result = f;
      break;

    case "13":
      let count=0,n=2;
      while(count<3){
        let sum=1;
        for(let i=2;i<=n/2;i++) if(n%i==0) sum+=i;
        if(sum==n){ result += n+" "; count++; }
        n++;
      }
      break;

    case "14":
      for(let x=-10;x<=10;x++)
        for(let y=-10;y<=10;y++)
          for(let z=-10;z<=10;z++)
            if(4*x+3*y-9*z==5)
              result += `${x},${y},${z}\n`;
      break;

    case "15":
      result = Math.exp(val("x"));
      break;

    case "16":
      result = Math.PI * (val("r")/2)**2;
      break;

    case "17":
      let r = val("r");
      result = `Area: ${Math.PI*r*r}\nCircumference: ${2*Math.PI*r}`;
      break;

    case "18":
      let arr = val("arr").split(",").map(Number);
      let avg = arr.reduce((a,b)=>a+b)/arr.length;
      result = `Avg: ${avg}\nMin: ${Math.min(...arr)}\nMax: ${Math.max(...arr)}`;
      break;

    case "19":
      result = val("arr").split(",").reverse().join(" ");
      break;

    // ✅ MATRIX MULTIPLICATION
    case "20":
      let a11 = +val("a11"), a12 = +val("a12");
      let a21 = +val("a21"), a22 = +val("a22");

      let b11 = +val("b11"), b12 = +val("b12");
      let b21 = +val("b21"), b22 = +val("b22");

      let c11 = a11*b11 + a12*b21;
      let c12 = a11*b12 + a12*b22;
      let c21 = a21*b11 + a22*b21;
      let c22 = a21*b12 + a22*b22;

      result =
`Result Matrix:

[ ${c11}  ${c12} ]
[ ${c21}  ${c22} ]`;
      break;
  }

  output.textContent = result;
}