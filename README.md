# 🍴 RESTRO

A food delivery web app built with React, Parcel and Redux Toolkit. Find restaurants near you, open a menu, fill a cart and place an order.

Live at **[restro.curioushiva.in](https://restro.curioushiva.in/)** 🚀

<hr style="height:3px; border:none; background-color:#3D444D;">

## ✨ Features

- Picks up your location from your IP, so nearby restaurants load right away
- Search any place to look somewhere else
- Menus with categories, items and quantities
- Sample menus when the real one isn't available, with a notice saying so
- Cart with delivery charges and totals
- Accounts, saved address, orders with status and a downloadable bill
- Order history, kept until you refresh
- About page built from GitHub data
- Shimmer loaders while things load

<hr style="height:3px; border:none; background-color:#3D444D;">

## ⚙️ Tech Stack

React, Parcel, Redux Toolkit, custom hooks and plain CSS. Data comes from [Restro Server](https://github.com/curioushiva/restro-server), plus IPinfo for location and the GitHub API for the about page.

<hr style="height:3px; border:none; background-color:#3D444D;">

## 🛠️ Setup

Needs Node 16 or later.

```js
git clone https://github.com/curioushiva/restro-app.git
cd restro-app
npm install
```

Then make your `.env` :

```js
cp .env.example .env
```

```env
REACT_APP_IPINFO_APIKEY = your_ipinfo_token

SWIGGY_RESTAURANT_API = https://your-server.com/api/restaurants
SWIGGY_MENU_API = https://your-server.com/api/menu
SWIGGY_LOC_API = https://your-server.com/api/misc/place-autocomplete?input=
SWIGGY_GEO_API = https://your-server.com/api/misc/address-recommend?place_id=
```

Point the four Swiggy vars at your own [Restro Server](https://github.com/curioushiva/restro-server). Keep the `?input=` and `?place_id=` endings, the other two don't need a `?`. The IPinfo token is optional.

Don't point these at swiggy.com directly. Only the restaurant list works there, menus are bot blocked and the two misc ones are POST only. The server sorts all that out.

Restart the dev server after editing `.env`, and delete `.parcel-cache` if an old value sticks around. On Vercel or Netlify, add the same vars in the host settings instead.

```js
npm run start     // dev
npm run build     // production
```

<hr style="height:3px; border:none; background-color:#3D444D;">

## 🍽️ Sample menus

Swiggy blocks the server from fetching menus live, so the server keeps around 110 real menus saved with it. Open a restaurant it doesn't have and it sends back a different restaurant's menu, so the page still shows food. When that happens you get a notice at the top :

> Sample menu — live data for this restaurant isn't available, so we're showing a real menu from **Burger King** as a placeholder.

The menu below works like normal. The restaurant name on the page will be the placeholder's name too, since that's whose menu you're seeing. If no menu can be served at all, the page says "Menu unavailable".

<hr style="height:3px; border:none; background-color:#3D444D;">

## 🤝 Contribution

Fork it, branch off, commit and open a PR. Contributions are welcome.

<hr style="height:3px; border:none; background-color:#3D444D;">

## 💡 Acknowledgments

I learned React from **Namaste React** by **Mr. Akshay Saini**. His teaching played a huge role in me being able to build something like RESTRO, so a big thank you to him.

<hr style="height:3px; border:none; background-color:#3D444D;">

## 👨‍💻 Author

Built with ❤️ by **[Curioushiva](https://www.instagram.com/curioushiva/)**

If you liked it, a ⭐ on the repo would make my day 🙌
