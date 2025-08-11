import React from 'react';
import ProductItem from './ProductItem';

function ProductsList({ products, setSorting, sortType, count }) {
  const getIcon = type => {
    if (sortType !== type) {
      return 'fa-sort';
    }

    switch (count) {
      case 1:
        return 'fa-sort-up';
      case 2:
        return 'fa-sort-down';
      default:
        return 'fa-sort';
    }
  };

  return (
    <table
      data-cy="ProductTable"
      className="table is-striped is-narrow is-fullwidth"
    >
      <thead>
        <tr>
          <th>
            <span className="is-flex is-flex-wrap-nowrap">
              ID
              <a href="#/" onClick={() => setSorting('id')}>
                <span className="icon">
                  <i data-cy="SortIcon" className={`fas ${getIcon('id')} `} />
                </span>
              </a>
            </span>
          </th>

          <th>
            <span className="is-flex is-flex-wrap-nowrap">
              Product
              <a href="#/" onClick={() => setSorting('product')}>
                <span className="icon">
                  <i
                    data-cy="SortIcon"
                    className={`fas ${getIcon('product')} `}
                  />
                </span>
              </a>
            </span>
          </th>

          <th>
            <span className="is-flex is-flex-wrap-nowrap">
              Category
              <a href="#/" onClick={() => setSorting('category')}>
                <span className="icon">
                  <i
                    data-cy="SortIcon"
                    className={`fas ${getIcon('category')} `}
                  />
                </span>
              </a>
            </span>
          </th>

          <th>
            <span className="is-flex is-flex-wrap-nowrap">
              User
              <a href="#/" onClick={() => setSorting('user')}>
                <span className="icon">
                  <i data-cy="SortIcon" className={`fas ${getIcon('user')} `} />
                </span>
              </a>
            </span>
          </th>
        </tr>
      </thead>

      <tbody>
        {products.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </tbody>
    </table>
  );
}

export default ProductsList;
