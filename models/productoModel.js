
let productos = [
    { id: 1, nombre: "Leche Entera 1L", precio: 1290, categoria: "Lacteos" },
    { id: 2, nombre: "Pan Integral", precio: 980, categoria: "Panaderia" },
    { id: 3, nombre: "Queso Gouda 500g", precio: 2450, categoria: "Lacteos" }
];

const productoModel = {
    obtenerTodos: async () => {
        return productos;
    },

    obtenerStats: async () => {
        const total = productos.length;
        const precios = productos.map(p => p.precio);
        const min = Math.min(...precios);
        const max = Math.max(...precios);
        const avg = total > 0 ? precios.reduce((a, b) => a + b, 0) / total : 0;

        return {
            total_productos: total,
            precio_minimo: min,
            precio_maximo: max,
            precio_promedio: parseFloat(avg.toFixed(2))
        };
    },

    buscarPorCategoria: async (categoria) => {
        return productos
            .filter(p => p.categoria.toLowerCase() === categoria.toLowerCase())
            .sort((a, b) => a.nombre.localeCompare(b.nombre));
    }
};

module.exports = productoModel;