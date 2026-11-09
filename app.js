const jokeText = document.querySelector('#joke-text');
const punchlineText = document.querySelector('#joke-punchline');
const button = document.querySelector('#joke-button');
const buttonLabel = button.querySelector('.button-label');

async function getJoke() {
  button.disabled = true;
  buttonLabel.textContent = 'Finding a good one…';
  jokeText.className = 'joke-placeholder is-loading';
  jokeText.textContent = 'Asking the internet for a laugh…';
  punchlineText.hidden = true;

  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    if (!response.ok) throw new Error(`Joke request failed (${response.status})`);

    const joke = await response.json();
    if (!joke.setup || !joke.punchline) throw new Error('The API sent an incomplete joke.');

    jokeText.className = 'joke-setup';
    jokeText.textContent = joke.setup;
    punchlineText.textContent = joke.punchline;
    punchlineText.hidden = false;
  } catch (error) {
    jokeText.className = 'joke-placeholder is-error';
    jokeText.textContent = 'Oops, the joke got lost on its way here. Check your connection and try again.';
    console.error('Unable to fetch a joke:', error);
  } finally {
    button.disabled = false;
    buttonLabel.textContent = 'Another one';
  }
}

button.addEventListener('click', getJoke);
getJoke();
