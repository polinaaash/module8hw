(function () {
	'use strict';

	var DOGS_API_URL = 'https://dog.ceo/api/breeds/image/random/20';
	var CATS_API_URL = 'https://api.thecatapi.com/v1/images/search?limit=20';
	var PLACEHOLDER_API_URL = 'https://jsonplaceholder.typicode.com/photos?_start=0&_limit=30';

	var galleryGrid = document.getElementById('galleryGrid');
	var loader = document.getElementById('loader');
	var galleryError = document.getElementById('galleryError');
	var btnDogs = document.getElementById('btnDogs');
	var btnCats = document.getElementById('btnCats');
	var btnPlaceholder = document.getElementById('btnPlaceholder');

	function showLoader() {
		loader.classList.add('gallery__loader_visible');
		galleryError.textContent = '';
	}

	function hideLoader() {
		loader.classList.remove('gallery__loader_visible');
	}

	function showError(message) {
		galleryError.textContent = message;
	}

	function clearGallery() {
		galleryGrid.innerHTML = '';
	}

	function createImageItem(imageUrl, altText) {
		var item = document.createElement('div');
		item.className = 'gallery__item';
		var img = document.createElement('img');
		img.className = 'gallery__img';
		img.src = imageUrl;
		img.alt = altText;
		item.appendChild(img);
		return item;
	}

	function renderImages(urlList, altText) {
		urlList.forEach(function (url) {
			galleryGrid.appendChild(createImageItem(url, altText));
		});
	}

	function fetchDogs() {
		showLoader();
		clearGallery();
		fetch(DOGS_API_URL)
			.then(function (response) {
				if (!response.ok) {
					throw new Error('Ошибка сети: ' + response.status);
				}
				return response.json();
			})
			.then(function (data) {
				var imageUrls = data.message;
				if (!Array.isArray(imageUrls) || imageUrls.length === 0) {
					throw new Error('Нет данных с картинками');
				}
				renderImages(imageUrls, 'Собака');
			})
			.catch(function (error) {
				showError('Не удалось загрузить собачек: ' + error.message);
			})
			.finally(function () {
				hideLoader();
			});
	}

	function fetchCats() {
		showLoader();
		clearGallery();
		fetch(CATS_API_URL)
			.then(function (response) {
				if (!response.ok) {
					throw new Error('Ошибка сети: ' + response.status);
				}
				return response.json();
			})
			.then(function (data) {
				if (!Array.isArray(data) || data.length === 0) {
					throw new Error('Нет данных с картинками');
				}
				var imageUrls = data.map(function (item) {
					return item.url;
				});
				renderImages(imageUrls, 'Кот');
			})
			.catch(function (error) {
				showError('Не удалось загрузить котиков: ' + error.message);
			})
			.finally(function () {
				hideLoader();
			});
	}

	async function fetchPlaceholder() {
		showLoader();
		clearGallery();
		try {
			var response = await fetch(PLACEHOLDER_API_URL);
			if (!response.ok) {
				throw new Error('Ошибка сети: ' + response.status);
			}
			var data = await response.json();
			if (!Array.isArray(data) || data.length === 0) {
				throw new Error('Нет данных с картинками');
			}
			var imageUrls = data.map(function (item) {
				return item.thumbnailUrl || item.url;
			});
			renderImages(imageUrls, 'Фото');
		} catch (error) {
			showError('Не удалось загрузить фото: ' + error.message);
		} finally {
			hideLoader();
		}
	}

	function handleDogsClick(event) {
		event.preventDefault();
		fetchDogs();
	}

	function handleCatsClick(event) {
		event.preventDefault();
		fetchCats();
	}

	function handlePlaceholderClick(event) {
		event.preventDefault();
		fetchPlaceholder();
	}

	async function init() {
		btnDogs.addEventListener('click', handleDogsClick);
		btnCats.addEventListener('click', handleCatsClick);
		btnPlaceholder.addEventListener('click', handlePlaceholderClick);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
