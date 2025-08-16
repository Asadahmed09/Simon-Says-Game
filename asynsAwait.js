// async function hello() {
// return "Hello ki hal ay !";
//   throw "no return statement : promised not fulfilled";
// }
// hello()
// 	.then((res) => {
// 		console.log("ki hal ay is printed as result : ", res);
// 	})
// 	.catch((err) => {
// 		console.log("caught an error : ", err);
// 	});
async function demo() {
	await getNum();
	await getNum();
	getNum();
}
function getNum() {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			console.log(Math.floor(Math.random() * 10) + 1);
			resolve();
		}, 1000);
	});
}

function colorChange(color) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
      let number =  Math.floor(Math.random()*4)+1;
      if(number>2){
        reject("Promise rejected as number is greater than 2");
      }
      let h1 = document.querySelector("h1");
			h1.style.color = color;
			resolve();
		}, 1000);
	});
}
async function headingColor(){
  try{
    await colorChange("blue");
  await colorChange("orange");
  await colorChange("red");
  await colorChange("purple");
  }
  catch(err){
    console.log(err);
  }
  console.log("error is handled carefully and succesfully");
}