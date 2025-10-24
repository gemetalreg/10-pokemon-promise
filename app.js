"use strict";

const url = "https://pokeapi.co/api/v2/pokemon/ditto";

fetch(url)
  .then((response) => {
    if (!response.ok) {
      throw new Error(response.status);
    }
    return response.json();
  })
  .then((json) => {
    const ability = json["abilities"][0].ability;
    const abilityURL = ability.url;
    return fetch(abilityURL);
  })
  .then((response) => {
    if (!response.ok) {
      throw new Error(response.status);
    }
    return response.json();
  })
  .then((json) => {
    const enEffectEntry = json["effect_entries"].find(
      (effectEntry) => effectEntry.language.name === "en"
    );
    if (enEffectEntry) {
      const enEffect = enEffectEntry.effect;
      console.log(enEffect);
    }
  })
  .catch((err) => console.error(err));