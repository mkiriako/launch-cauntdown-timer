const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const targetDate = new Date().getTime() + 14 * 24 * 60 * 60 * 1000;
const countdown = setInterval(() => {
  // ვიღებთ მიმდინარე დროს მილიწამებში
  const now = new Date().getTime();

  // ვითვლით სხვაობას სამიზნე და მიმდინარე დროს შორის
  const distance = targetDate - now;

  // 4. მილიწამების გადაყვანა დღეებში, საათებში, წუთებსა და წამებში
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // 5. შედეგის გამოტანა HTML-ში (თუ რიცხვი 10-ზე ნაკლებია, წინ ვუწერთ 0-ს)
  daysElement.innerText = days < 10 ? "0" + days : days;
  hoursElement.innerText = hours < 10 ? "0" + hours : hours;
  minutesElement.innerText = minutes < 10 ? "0" + minutes : minutes;
  secondsElement.innerText = seconds < 10 ? "0" + seconds : seconds;

  // თუ დრო ამოიწურა, ვაჩერებთ ტაიმერს
  if (distance < 0) {
    clearInterval(countdown);
    daysElement.innerText = "00";
    hoursElement.innerText = "00";
    minutesElement.innerText = "00";
    secondsElement.innerText = "00";
  }
}, 1000);
