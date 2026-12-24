const Product = require('../models/Product');
const { S, L } = require('../config/examConstants');

const SORT_OPTIONS = {
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    newest: { createdAt: -1 }
};

function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parsePage(value) {
    if (typeof value !== 'string' || !/^\d+$/.test(value)) {
        return 1;
    }

    const page = Number(value);
    return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

function buildFilter(query) {
    const filter = {};
    const q = typeof query.q === 'string' ? query.q.trim() : '';
    const category = typeof query.category === 'string'
        ? query.category.trim()
        : '';

    if (q) {
        filter.name = {
            $regex: escapeRegex(q),
            $options: 'i'
        };
    }

    if (category) {
        filter.category = category;
    }

    return {
        filter,
        q,
        category
    };
}

function buildPaginationUrl(query, page) {
    const params = new URLSearchParams();

    if (query.q) {
        params.set('q', query.q);
    }

    if (query.category) {
        params.set('category', query.category);
    }

    params.set('sort', query.sort);
    params.set('page', String(page));

    return `/?${params.toString()}`;
}

async function renderHome(req, res, next) {
    try {
        const query = req.query || {};
        const { filter, q, category } = buildFilter(query);
        const sort = Object.prototype.hasOwnProperty.call(SORT_OPTIONS, query.sort)
            ? query.sort
            : 'newest';
        const requestedPage = parsePage(query.page);

        const [totalProducts, collectionCount, categories] = await Promise.all([
            Product.countDocuments(filter),
            Product.countDocuments({}),
            Product.distinct('category')
        ]);

        const totalPages = Math.ceil(totalProducts / S);
        const page = totalPages === 0
            ? 1
            : Math.min(requestedPage, totalPages);
        const skip = (page - 1) * S;

        const products = await Product.find(filter)
            .sort(SORT_OPTIONS[sort])
            .skip(skip)
            .limit(S);

        const paginationPages = [];
        for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
            paginationPages.push(pageNumber);
        }

        const activeFilters = Boolean(q || category);
        const paginationQuery = {
            q: q,
            category: category,
            sort: sort
        };

        res.render('index', {
            products,
            categories,
            q,
            category,
            sort,
            page,
            totalPages,
            totalProducts,
            collectionCount,
            activeFilters,
            paginationPages,
            paginationUrl: function (pageNumber) {
                return buildPaginationUrl(paginationQuery, pageNumber);
            },
            lowStockThreshold: L
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    renderHome,
    escapeRegex,
    parsePage,
    buildFilter
};
