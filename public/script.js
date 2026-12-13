'use strict';

const API_URL = 'http://localhost:3000/jokebook';

const categoriesButton = document.getElementById('categoriesButton');
const jokeButton = document.getElementById('jokeButton');
const categorySelect = document.getElementById('categorySelect');

const jokeQuestion = document.getElementById('jokeQuestion');
const jokeResponse = document.getElementById('jokeResponse');
const message = document.getElementById('message');

let categories = [];

async function getCategories() {

    try {
        message.classList.remove('error');
        message.textContent = 'Pobieranie kategorii...';

        const res = await fetch(`${API_URL}/categories`);

        if (!res.ok) {
            throw new Error('Nie udało się pobrać kategorii.');
        }

        categories = await res.json();

        if (!Array.isArray(categories) || categories.length === 0) {
            throw new Error('Brak dostępnych kategorii.');
        }

        categorySelect.innerHTML = '';

        const randomOption = document.createElement('option');
        randomOption.value = '';
        randomOption.textContent = 'Dowolna kategoria';

        categorySelect.appendChild(randomOption);

        categories.forEach(category => {

            const option = document.createElement('option');

            option.value = category;
            option.textContent = category;

            categorySelect.appendChild(option);

        });

        categorySelect.disabled = false;
        jokeButton.disabled = false;

        message.textContent = 'Kategorie zostały pobrane.';

    } catch (error) {

        categorySelect.disabled = true;
        jokeButton.disabled = true;

        message.classList.add('error');
        message.textContent =
            'Nie udało się pobrać kategorii. Sprawdź backend.';

        console.error(error);
    }
}

async function getRandomJoke() {

    try {
        message.classList.remove('error');
        message.textContent = 'Losowanie żartu...';

        let category = categorySelect.value;

        if (category === '') {

            const randomIndex = Math.floor(
                Math.random() * categories.length
            );

            category = categories[randomIndex];
        }

        const res = await fetch(
            `${API_URL}/joke/${encodeURIComponent(category)}`
        );

        if (!res.ok) {
            throw new Error('Nie udało się pobrać żartu.');
        }

        const data = await res.json();

        jokeQuestion.textContent = data.joke;
        jokeResponse.textContent = data.response;

        message.textContent = 'Kategoria: ' + category;

    } catch (error) {

        message.classList.add('error');
        message.textContent =
            'Nie udało się pobrać żartu. Sprawdź backend.';

        console.error(error);
    }
}

categoriesButton.addEventListener('click', getCategories);

jokeButton.addEventListener('click', getRandomJoke);