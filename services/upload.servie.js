export const listProductsServicePage = async (page, limit) => {
    page = page <1 ? 1 : page;
    limit = limit > 10 ? 10 : limit;

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
    Product.find()
        .sort({_id : 1})
        .skip(skip)
        .limit(limit),
    Product.countDocuments()
    ]);

    return {
        products,
        total,
        page,
        pages: Math.ceil(total / limit)
    };
}