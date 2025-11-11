/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/css/index.scss":
/*!****************************!*\
  !*** ./src/css/index.scss ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/js/agency-client.js":
/*!*********************************!*\
  !*** ./src/js/agency-client.js ***!
  \*********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addAgency: () => (/* binding */ addAgency),
/* harmony export */   searchAgencies: () => (/* binding */ searchAgencies)
/* harmony export */ });
const API_URL = 'http://localhost:8080/api';

async function searchAgencies(term) {
    const response = await fetch(`${API_URL}/agencies/search?term=${encodeURIComponent(term)}`, {
        headers: {
            'Accept': 'application/json'
        }
    });
    if (!response.ok) {
        throw new Error('Search failed');
    }
    return await response.json();
}

async function addAgency(agency) {
    const response = await fetch(`${API_URL}/agencies/add`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(agency)
    });
    if (!response.ok) {
        throw new Error('Add failed');
    }
    return await response.json();
}

/***/ }),

/***/ "./src/js/agency.js":
/*!**************************!*\
  !*** ./src/js/agency.js ***!
  \**************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   init: () => (/* binding */ init)
/* harmony export */ });
/* harmony import */ var _agency_client_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./agency-client.js */ "./src/js/agency-client.js");


function init() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            document.querySelectorAll('.section').forEach(section => {
                section.style.display = section.id === sectionId ? 'block' : 'none';
            });
        });
    });

    document.getElementById('search-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const searchTerm = document.getElementById('search-agency').value;
        const resultsDiv = document.getElementById('search-results');

        resultsDiv.innerHTML = '';

        try {
            const agencies = await (0,_agency_client_js__WEBPACK_IMPORTED_MODULE_0__.searchAgencies)(searchTerm);

            if (agencies.length === 0) {
                const message = document.createElement('p');
                message.textContent = 'No agencies found.';
                resultsDiv.appendChild(message);
            } else {
                const table = document.createElement('table');
                table.className = 'table table-striped';

                const thead = document.createElement('thead');
                const headerRow = document.createElement('tr');
                ['Name', 'Address', 'City', 'Contact'].forEach(text => {
                    const th = document.createElement('th');
                    th.textContent = text;
                    headerRow.appendChild(th);
                });
                thead.appendChild(headerRow);
                table.appendChild(thead);

                const tbody = document.createElement('tbody');
                agencies.forEach(agency => {
                    const row = document.createElement('tr');
                    [agency.agencyName, agency.address, agency.city, agency.contactInfo].forEach(text => {
                        const td = document.createElement('td');
                        td.textContent = text;
                        row.appendChild(td);
                    });
                    tbody.appendChild(row);
                });
                table.appendChild(tbody);

                resultsDiv.appendChild(table);
            }
        } catch (error) {
            const errorMessage = document.createElement('p');
            errorMessage.className = 'text-danger';
            errorMessage.textContent = 'Error fetching agencies.';
            resultsDiv.appendChild(errorMessage);
        }
    });

    document.getElementById('add-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('agency-name').value;
        const address = document.getElementById('agency-address').value;
        const city = document.getElementById('agency-city').value;
        const contact = document.getElementById('agency-contact').value;
        const messageDiv = document.getElementById('add-message');

        messageDiv.innerHTML = '';

        try {
            const agency = {
                agencyName: name,
                address: address,
                city: city,
                contactInfo: contact,
                image: ''
            };
            const response = await (0,_agency_client_js__WEBPACK_IMPORTED_MODULE_0__.addAgency)(agency);

            const successMessage = document.createElement('p');
            successMessage.className = 'text-success';
            successMessage.textContent = 'Agency added successfully!';
            messageDiv.appendChild(successMessage);
            document.getElementById('add-form').reset();
        } catch (error) {
            const errorMessage = document.createElement('p');
            errorMessage.className = 'text-danger';
            errorMessage.textContent = 'Failed to add agency: ' + (error.message || 'Unknown error');
            messageDiv.appendChild(errorMessage);
        }
    });
}

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _css_index_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./css/index.scss */ "./src/css/index.scss");
/* harmony import */ var _js_agency_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./js/agency.js */ "./src/js/agency.js");



(0,_js_agency_js__WEBPACK_IMPORTED_MODULE_1__.init)();
})();

/******/ })()
;
//# sourceMappingURL=main.js.map