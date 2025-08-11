/* eslint-disable jsx-a11y/accessible-emoji */
import React, { useState } from 'react';
import './App.scss';

import usersFromServer from './api/users';
import categoriesFromServer from './api/categories';
import productsFromServer from './api/products';
import UsersTabs from './components/UsersTabs';

const products = productsFromServer.map(product => {
  const category = categoriesFromServer.find(c => c.id === product.categoryId);
  const user = usersFromServer.find(u => u.id === category.ownerId);

  return {
    ...product,
    category,
    user,
  };
});

export const App = () => {
  const [selectedUser, setSelectedUser] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [sortType, setSortType] = useState('');
  const [selectedCategories, setSelectedCategories] = useState({
    all: true,
    grocery: false,
    drinks: false,
    fruits: false,
    electronics: false,
    clothes: false,
  });
  let filteredProducts = [...products];

  const isCategoriesSelected = (categories = selectedCategories) => {
    const filters = { ...categories };

    delete filters.all;

    return Object.values(filters).some(filter => filter);
  };

  function selectCategory(categoryName) {
    if (categoryName === 'all') {
      setSelectedCategories({
        all: true,
        grocery: false,
        drinks: false,
        fruits: false,
        electronics: false,
        clothes: false,
      });
    } else {
      const copy = { ...selectedCategories };

      copy[categoryName] = !copy[categoryName];
      copy.all = !isCategoriesSelected(copy);
      setSelectedCategories(copy);
    }
  }

  function filterProductsBy(userId, q) {
    let copy = [...products];

    if (userId) {
      copy = copy.filter(product => product.user.id === userId);
    }

    if (isCategoriesSelected()) {
      copy = copy.filter(
        product => selectedCategories[product.category.title.toLowerCase()],
      );
    }

    if (q) {
      copy = copy.filter(product => {
        return product.name.toLowerCase().includes(q.toLowerCase());
      });
    }

    // copy.sort((product1, product)=>{
    //   switch(sortType){
    //     case 'product':
    //       return product1
    //   }
    // })

    return copy;
  }

  function clearAllFilters() {
    setSelectedUser(0);
    setSearchText('');
    setSelectedCategories({
      all: true,
      grocery: false,
      drinks: false,
      fruits: false,
      electronics: false,
      clothes: false,
    });
  }

  filteredProducts = filterProductsBy(selectedUser, searchText);

  return (
    <div className="section">
      <div className="container">
        <h1 className="title">Product Categories</h1>

        <div className="block">
          <nav className="panel">
            <p className="panel-heading">Filters</p>
            <UsersTabs
              users={usersFromServer}
              selectedUser={selectedUser}
              setSelectedUser={setSelectedUser}
            />

            <div className="panel-block">
              <p className="control has-icons-left has-icons-right">
                <input
                  data-cy="SearchField"
                  type="text"
                  value={searchText}
                  className="input"
                  placeholder="Search"
                  onChange={e => setSearchText(e.target.value)}
                />

                <span className="icon is-left">
                  <i className="fas fa-search" aria-hidden="true" />
                </span>
                {searchText && (
                  <span className="icon is-right">
                    {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
                    <button
                      data-cy="ClearButton"
                      type="button"
                      className="delete"
                      onClick={() => setSearchText('')}
                    />
                  </span>
                )}
              </p>
            </div>

            <div className="panel-block is-flex-wrap-wrap">
              <a
                href="#/"
                data-cy="AllCategories"
                className={`button is-success mr-6 ${selectedCategories.all ? '' : 'is-outlined'}`}
                onClick={() => selectCategory('all')}
              >
                All
              </a>
              {categoriesFromServer.map(category => (
                <a
                  key={category.id}
                  data-cy="Category"
                  className={`button mr-2 my-1 ${selectedCategories[category.title.toLowerCase()] ? 'is-info' : ''}`}
                  href="#/"
                  onClick={() => selectCategory(category.title.toLowerCase())}
                >
                  {category.title}
                </a>
              ))}
            </div>

            <div className="panel-block">
              <a
                data-cy="ResetAllButton"
                href="#/"
                className="button is-link is-outlined is-fullwidth"
                onClick={clearAllFilters}
              >
                Reset all filters
              </a>
            </div>
          </nav>
        </div>

        <div className="box table-container">
          {filteredProducts.length === 0 && (
            <p data-cy="NoMatchingMessage">
              No products matching selected criteria
            </p>
          )}

          {filteredProducts.length > 0 && (
            <table
              data-cy="ProductTable"
              className="table is-striped is-narrow is-fullwidth"
            >
              <thead>
                <tr>
                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      ID
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort" />
                        </span>
                      </a>
                    </span>
                  </th>

                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      Product
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort-down" />
                        </span>
                      </a>
                    </span>
                  </th>

                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      Category
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort-up" />
                        </span>
                      </a>
                    </span>
                  </th>

                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      User
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort" />
                        </span>
                      </a>
                    </span>
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map(product => (
                  <tr data-cy="Product" key={product.id}>
                    <td className="has-text-weight-bold" data-cy="ProductId">
                      {product.id}
                    </td>

                    <td data-cy="ProductName">{product.name}</td>
                    <td data-cy="ProductCategory">
                      {product.category.icon} - {product.category.title}
                    </td>

                    <td
                      data-cy="ProductUser"
                      className={`${product.user.sex === 'm' ? 'has-text-link' : 'has-text-danger'}`}
                    >
                      {product.user.name}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
