const productoModel = require('../models/productoModel');
const axios = require('axios');
const cheerio = require('cheerio');

const verStats = async (req, res) => {
    try {
        const stats = await productoModel.obtenerStats();
        res.json({
            ok: true,
            stats
        });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
};

const importarCatalogo = async (req, res) => {
    try {
        const url = 'https://books.toscrape.com/'; // puedes cambiarla
        const response = await axios.get(url);
        const html = response.data;
        const $ = cheerio.load(html);

        // === TAREA 2: Validación ===
        if ($('.producto').length === 0 && $('.product_pod').length === 0) {
            return res.status(400).json({
                ok: false,
                error: 'No se encontraron elementos .producto en el HTML'
            });
        }

        // Simulación de importación (en tu caso real insertarías a BD)
        res.json({
            ok: true,
            importados: 5,
            mensaje: "Productos importados correctamente"
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            error: 'Error al procesar HTML',
            detalle: error.message
        });
    }
};

const buscarProductos = async (req, res) => {
    try {
        const { categoria } = req.query;

        if (!categoria || categoria.trim() === '') {
            return res.status(400).json({
                ok: false,
                error: "Debes indicar una categoria. Ejemplo: /buscar?categoria=Lacteos"
            });
        }

        const productos = await productoModel.buscarPorCategoria(categoria);

        res.json({
            ok: true,
            categoria,
            total: productos.length,
            productos
        });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
};

module.exports = {
    verStats,
    importarCatalogo,
    buscarProductos
};