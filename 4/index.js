function createArr() {
  const arr = [];
  for (var i = 0; i <= 100; i++){
    arr[i] = i;
  }
  return arr
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function button1Fun() {
    const arr = createArr().filter(i => i % 3 == 0)
    console.log(arr)
}

function button2Fun() {
  const arr = createArr();
  for (let i = 100; i <= 150; i++) {
    arr.push(i);
  }
  console.log(arr);
}

function button3Fun() {
  const arr = createArr().map(i => i + 3);
  console.log(arr);
}

function button4Fun() {
  const arr = createArr();
  console.log(arr.slice(20, 41));
}

function button5Fun() {
  const arr = createArr();

  shuffleArray(arr);
  console.log("Shuffled:", [...arr]);
  arr.sort((a, b) => b - a);
  console.log("Sorted descending:", arr);
}