const mul=require("./app");
if (mul(2,3)==6){
    console.log("Test case 1 passed");
}
else{
    throw new Error("Test case 1 failed");
}