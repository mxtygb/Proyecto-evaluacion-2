const axios = require('axios');
const cheerio = require('cheerio');

const extraerDatos = async () => {

    // URL a analizar
    const url = 'https://books.toscrape.com/';

    // Obtener HTML
    const response = await axios.get(url);

    // Validar HTML
    if (!response.data) {
        throw new Error('HTML vacío');
    }

    // Cargar HTML con cheerio
    const $ = cheerio.load(response.data);

    const libros = [];

    // Recorrer productos
    $('.product_pod').each((index, element) => {

        const titulo = $(element)
            .find('h3 a')
            .attr('title');

        const precio = $(element)
            .find('.price_color')
            .text();

        const disponibilidad = $(element)
            .find('.availability')
            .text()
            .trim();

        libros.push({
            titulo,
            precio,
            disponibilidad
        });
    });

    return libros;
};

module.exports = {
    extraerDatos
};