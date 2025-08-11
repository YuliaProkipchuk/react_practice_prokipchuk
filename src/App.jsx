/* eslint-disable jsx-a11y/accessible-emoji */
import React, { useState } from 'react';
import './App.scss';

import usersFromServer from './api/users';
import categoriesFromServer from './api/categories';
import productsFromServer from './api/products';
import UsersTabs from './components/UsersTabs';
import ProductsList from './components/ProductsList';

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
  const [sortOrder, setSortOrder] = useState('');
  const [count, setCount] = useState(0);

  const [selectedCategories, setSelectedCategories] = useState({
    all: true,
    grocery: false,
    drinks: false,
    fruits: false,
    electronics: false,
    clothes: false,
  });
  let filteredProducts = [...products];

  const handleSortTypeChange = type => {
    if (sortType !== type) {
      setSortType(type);
      setSortOrder('asc');
      setCount(1);
    } else {
      switch (count) {
        case 1: {
          setSortOrder('desc');
          setCount(count + 1);
          break;
        }

        case 2: {
          setSortOrder('');
          setSortType('');
          setCount(0);
          break;
        }

        default:
          break;
      }
    }
  };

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

    if (sortType) {
      copy.sort((product1, product2) => {
        switch (sortType) {
          case 'product': {
            const res = product1.name
              .toLowerCase()
              .localeCompare(product2.name.toLowerCase());

            return sortOrder === 'asc' ? res : res * -1;
          }

          case 'category': {
            const res = product1.category.title
              .toLowerCase()
              .localeCompare(product2.category.title.toLowerCase());

            return sortOrder === 'asc' ? res : res * -1;
          }

          case 'user': {
            const res = product1.user.name
              .toLowerCase()
              .localeCompare(product2.user.name.toLowerCase());

            return sortOrder === 'asc' ? res : res * -1;
          }

          case 'id':
          default: {
            const res = product1.id - product2.id;

            return sortOrder === 'asc' ? res : res * -1;
          }
        }
      });
    }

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
    setSortOrder('');
    setSortType('');
    setCount(0);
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
            <ProductsList
              products={filteredProducts}
              setSorting={handleSortTypeChange}
              sortType={sortType}
              count={count}
            />
          )}
        </div>
      </div>
    </div>
  );
};
