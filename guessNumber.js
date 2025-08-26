let randomNumber = Math.floor(Math.random() * 100) + 1;
  let attempts = 0;
  let guessed = false;

  while (!guessed) {
      let guess = parseInt(prompt("Угадайте число от 1 до 100:"));
      attempts++;
      if (guess === randomNumber) {
          guessed = true;
          alert(`Поздравляем! Вы угадали число ${randomNumber} с ${attempts} попыток.`);
      } else if (guess < randomNumber) {
          alert("Больше!");
      } else {
          alert("Меньше!");
      }
  }