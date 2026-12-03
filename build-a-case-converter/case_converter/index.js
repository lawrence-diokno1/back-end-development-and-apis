function getUpperCase (txt) {
    const upperCaseText = txt.toUpperCase();

    return upperCaseText;
}

function getLowerCase (txt) {
    const lowerCaseText = txt.toLowerCase();

    return lowerCaseText;
}

function getSentenceCase (txt) {
    const capitalized = txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase();

    return capitalized;
}

function getProperCase (txt) {
    const properCase = txt.toLowerCase().split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

    return properCase;
}

module.exports = {
    getUpperCase, getLowerCase, getSentenceCase, getProperCase
}