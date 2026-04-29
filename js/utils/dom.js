/**
 * DOM Utilities
 */

/**
 * Safely get element by ID
 */
function getElement(id) {
  return document.getElementById(id);
}

/**
 * Query selector helper
 */
function query(selector, parent = document) {
  return parent.querySelector(selector);
}

/**
 * Query all helper
 */
function queryAll(selector, parent = document) {
  return Array.from(parent.querySelectorAll(selector));
}

/**
 * Create element helper
 */
function createElement(tag, className = '', innerHTML = '') {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (innerHTML) el.innerHTML = innerHTML;
  return el;
}

/**
 * Add event listener to multiple elements
 */
function addEventListeners(selector, event, handler) {
  queryAll(selector).forEach(el => {
    el.addEventListener(event, handler);
  });
}

/**
 * Toggle class
 */
function toggleClass(element, className) {
  element.classList.toggle(className);
}

/**
 * Add class
 */
function addClass(element, className) {
  element.classList.add(className);
}

/**
 * Remove class
 */
function removeClass(element, className) {
  element.classList.remove(className);
}

/**
 * Has class
 */
function hasClass(element, className) {
  return element.classList.contains(className);
}

/**
 * Set multiple attributes
 */
function setAttributes(element, attrs) {
  Object.entries(attrs).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

/**
 * Clear inner HTML
 */
function clear(element) {
  element.innerHTML = '';
}

/**
 * Append multiple children
 */
function appendChildren(parent, ...children) {
  children.forEach(child => {
    if (child instanceof HTMLElement) {
      parent.appendChild(child);
    }
  });
}
