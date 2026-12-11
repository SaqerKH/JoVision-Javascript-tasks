function createArr() {
  const Arr = [];
  var sum = 0;
  for (var i = 0; i <= 100; i++){
    Arr[i] = i;
    if (Arr[i] % 2 == 0){
      sum += Arr[i];
    }
  }
  alert("Array Have been Created Successfully !")
  console.log(sum)
}