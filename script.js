const spaceFacts = [
  "It would take nine years to walk to the moon.",
  "Mars is called the Red Planet because of its red coloring, which comes from the large amount of iron oxide – known on Earth as rust – on the planet’s surface.",
  "Mercury’s temperature varies from -280° F on its night side to 800° F during the day.",
  "If you can spot the Andromeda Galaxy with your naked eyes, you can see something 14.7 billion billion miles away.",
  "The Sun is 400 times larger than the Moon, but also 400 times as far away, making both objects appear to be the same size in our sky.",
  "Jupiter is the largest planet. It could contain the other seven planets in just 70 percent of its volume.",
  "Stars don’t twinkle until their light passes through Earth’s atmosphere.",
  "If Earth were the size of a tennis ball, the Sun would be a sphere 24 feet across, approximately 0.5 mile away.",
  "Of the 9,113 official features on the Moon, a mere 421 (4.6 percent) are not craters.",
  "Driving a car to the nearest star at 70 mph would take more than 356 billion years.",
  "Neptune’s moon Triton is the coldest known object in the solar system with an average surface temperature of -391° F.",
  "When the Moon is half-full (First and Last Quarter phases), it’s only 10 percent as bright as the Full Moon.",
  "Scientists estimate that the earliest stars formed some 200 million years after the Big Bang.",
  "Jupiter’s Great Red Spot, which rotates once approximately every six days, is an anti-cyclonic storm 22° south of the planet’s equator.",
  "If you drilled a tunnel through Earth and jumped in, you would reach the other side in 42 minutes and 12 seconds, and your top speed would be 17,670 mph.",
  "To escape Earth’s gravity, a spacecraft must travel more than 25,008 mph, or near Mach 33.",
  "It takes 1 billion seconds for the light from a star 31.7 light-years away to reach Earth.",
  "The International Space Station completes an orbit of Earth in about 90 minutes.",
  "Venus’ clouds trap a lot of the Sun’s heat, making its temperature the hottest in the solar system: 863° F.",
  "If the Milky Way were the size of a single tennis ball, the Andromeda Galaxy (M31) would lie 5.6 feet away."
];

function getRandomFact() {
  const randomIndex = Math.floor(Math.random() * spaceFacts.length);
  return spaceFacts[randomIndex];
}

// ___________________________

const loading_screen = document.getElementById("loading-screen");
const space_fact = document.getElementById("space-fact");

function show_loading() {
    loading_screen.style.display = 'grid';
    space_fact.textContent = getRandomFact();
}

// ___________________________

const info_popup = document.getElementById("info-popup");
const close_button = document.getElementById("info-close");

const info_title = document.getElementById("info-title");
const info_date = document.getElementById("info-date");
const info_image = document.getElementById("info-image");
const info_desc = document.getElementById("info-desc");

const card_data = new Map();



// ___________________________

const card_list = document.getElementById("card-list");

card_list.addEventListener("click", e => {
    const card = e.target.closest(".card-item");
    if (!card) return;

    const data = card_data.get(card);
    show_more(data)
});

close_button.addEventListener('click', function () {
    info_popup.style.display = 'none';
});

// ___________________________

const api_key = "O0E0Vb9LyvbTh62EmZNfpapuIIkLRvnx7WZFkYTP";
const api_url = "https://api.nasa.gov/planetary/apod";

//website - https://apod.nasa.gov/apod

function parse_date(input_date) {
    return input_date.toISOString().slice(0, 10);
}

function set_date_range(input_date) {
    let date;
    if (input_date) date = new Date(input_date);
    else date = new Date();

    end_date = parse_date(date);
    date.setDate(date.getDate() - 9);
    start_date = parse_date(date);
}

function date_range_show(start, end) {
    return `showing images through ${start} - ${end}`
}

// ___________________________


async function fetch_data() {
    show_loading();
    const url = `${api_url}?api_key=${api_key}&thumbs=${true}&start_date=${start_date}&end_date=${end_date}`
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
}

const date_range = document.getElementById("date-range");

let api_data;

function set_cards(api_data) {
    document.querySelectorAll(".card-item").forEach((card, i) => {
        const current_data = api_data[i];

        card_data.set(card, {
            id: i,
            title: current_data.title,
            date: current_data.date,
            image: current_data.url,
            desc: current_data.explanation,
        });
        const card_title = card.querySelector('.card-title');
        const card_date = card.querySelector('.card-date');
        const card_image = card.querySelector('.card-image');

        card_title.textContent = current_data.title;
        card_date.textContent = current_data.date;
        card_image.src = current_data.url;
    });
    date_range.textContent = date_range_show(start_date, end_date);
    loading_screen.style.display = 'none';
}

function show_more(data) {
    info_popup.style.display = 'grid';

    const card_title = data.title;
    const card_date = data.date;
    const card_image = data.image;
    const card_desc = data.desc;

    info_title.textContent = card_title;
    info_date.textContent = card_date;
    info_image.src = card_image;
    info_desc.textContent = card_desc;
}

function show_data() {
    fetch_data()
        .then(api_data => {
            set_cards(api_data);
        })
        .catch(err => {
            console.error("Error fetching data:", err);
        });
}

// ___________________________

const input = document.getElementById("dateInput");
const text = document.getElementById("dateText");

input.addEventListener("change", () => {
    console.log(input.value)
    set_date_range(input.value);
    show_data();
});

// ___________________________

set_date_range();
show_data();