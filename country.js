const btnInfo = document.querySelector('#btn');
const countryInput = document.querySelector('#cty-input');
const newContainer = document.querySelector('#container');

async function fetchCountries() {
  //async is keyword
  const countryName = countryInput.value;
  try {
    const res = await fetch(
      `https://restcountries.com/v3.1/name/${countryName}`
    );
    if (!res.ok) {
      //ok and status is predefined
      throw Error(`Request failed with status ${res.status}`);
    }
    const data = await res.json();
    const country = data?.[0];
    newContainer.insertAdjacentHTML('beforeend', renderHTML(country));
    if (country.borders && country.borders.length > 0) {
      const neighborCode = country.borders[0];
      fetchNeighbor(neighborCode);
    } else {
      newContainer.insertAdjacentHTML(
        'beforeend',
        `<p class="error">This country has no neighbors.</p>`
      );
    }
  } catch (e) {
    console.error(e);
    newContainer.innerHTML = `<p class="error">Country not found. Please enter a valid country name.</p>`;
  } finally {
    console.log('This is the final call');
  }
}
async function fetchNeighbor(neighborCode) {
  try {
    const res = await fetch(
      `https://restcountries.com/v3.1/alpha/${neighborCode}`
    );
    if (!res.ok) {
      throw Error(`Neighbor request failed with status ${res.status}`);
    }

    const data = await res.json();
    const neighbor = data?.[0];

    newContainer.insertAdjacentHTML(
      'beforeend',
      `<h3 class="neighbor-heading">Neighboring Country</h3>`
    );

    newContainer.insertAdjacentHTML('beforeend', renderHTML(neighbor));
  } catch (e) {
    console.error(e);
  }
}
const renderHTML = (country) => {
  const currencyKey = Object.keys(country['currencies'])[0];
  const currencyName = country['currencies'][currencyKey]['name'];
  return `
        <div class="country-card">
      <h2>${country?.name?.official}</h2>

      <img src="${country?.flags?.png}" alt="${country?.flags?.alt}" />

      <div class='sub-info'> 
        <p><b>Capital:</b> ${country?.capital}</p>
        <p><b>Population:</b> ${country?.population.toLocaleString()}</p>
        <p><b>Currency:</b> ${currencyName}</p>
      </div>
    </div>`;
};
btnInfo.addEventListener('click', () => {
  if (countryInput.value) {
    newContainer.innerHTML = '';
    fetchCountries();
  } else {
    newContainer.innerHTML = `<p class="error">Please enter a country name.</p>`;
  }
});
// create promise used for mock call
function fetch2(url) {
  const promise = new Promise((res, rej) => {
    //takes 2 arg resolve or reject
    setTimeout(() => {
      res('Success');
    }, 2000);
  });
  return promise;
}
